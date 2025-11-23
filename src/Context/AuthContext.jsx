import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { getCookieNames } from "../utils/getCookieNames";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cookieNames, setCookieNames] = useState([]);

  const login = async (id, password) => {
    try {
      const formdata = { id, password };

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/hospitals/login`,
        formdata,
        { withCredentials: true }
      );

      // API Success
      if (response.data.success) {
        const loggedUser = response.data.user;

        // Store user in state + localStorage
        setUser(loggedUser);
        localStorage.setItem("user", JSON.stringify(loggedUser));

        // Update cookie names
        setCookieNames(getCookieNames());

        return {
          success: true,
          role: loggedUser.role,
        };
      }

      // API error response
      return {
        success: false,
        message: response.data.message || "Invalid credentials",
      };
    } catch (err) {
      return {
        success: false,
        message: "Login failed. Try again.",
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    setCookieNames(getCookieNames());
  };

  // Load stored user on refresh
  // useEffect(() => {
  //   const saved = localStorage.getItem("user");
  //   if (saved) {
  //     setUser(JSON.parse(saved));
  //   }

  //   setCookieNames(getCookieNames());
  // }, []);
useEffect(() => {
  const saved = localStorage.getItem("user");

  if (saved) {
    setUser(JSON.parse(saved));
  } 
  else {
    // IF NO LOCAL STORAGE BUT COOKIE EXIST
    const cookies = getCookieNames();

    if (cookies.includes("super-admin")) {
      setUser({ role: "super-admin" });
    }
    if (cookies.includes("hospital-admin")) {
      setUser({ role: "hospital-admin" });
    }
    if (cookies.includes("doctor")) {
      setUser({ role: "doctor" });
    }
    if (cookies.includes("patient")) {
      setUser({ role: "patient" });
    }
  }

  setCookieNames(getCookieNames());
}, []);



  return (
    <AuthContext.Provider value={{ user, login, logout, cookieNames }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => useContext(AuthContext);
