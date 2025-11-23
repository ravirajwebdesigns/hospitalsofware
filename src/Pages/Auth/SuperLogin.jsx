import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  DarkMode,
  LightMode,
} from "@mui/icons-material";

import { UserIcon, LockClosedIcon } from "@heroicons/react/outline";

export default function Login() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isDark, setIsDark] = useState(false);
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL;

  axios.defaults.withCredentials = true;

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const decodeAuth = (encoded) => {
      try {
        const json = atob(encoded);
        return JSON.parse(json);
      } catch (error) {
        console.error("Decode failed:", error);
        return null;
      }
    };

    try {
      const formdata = {
        id: id,
        password: password,
      };

      const response = await axios.post(
        `${apiUrl}/api/admin/adminLogin`,
        formdata,
        { withCredentials: true }
      );

      // encoded string from backend
      const encodedAuth = response.data.result.safeToken;
      const authData = decodeAuth(encodedAuth);
      console.log("Decoded Auth:", authData);
      Cookies.set("super-admin", authData.token, {
        secure: true,
        sameSite: "None",
        expires: 1,
      });

      if (authData.role == "super-admin") {
        navigate("/super-admin");
      }
    } catch (error) {
      console.error("Login failed:", error);
      setError("Invalid ID or password");
    }
  };

  return (
    <Box
      className="min-h-screen flex items-center justify-center bg-gray-100  transition-colors"
      sx={{ p: 2 }}
    >
      <Paper
        elevation={6}
        className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-xl"
        sx={{ p: 5 }}
      >
        <IconButton
          onClick={toggleTheme}
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            color: isDark ? "#facc15" : "#4b5563",
          }}
        >
          {isDark ? <LightMode /> : <DarkMode />}
        </IconButton>

        <Box textAlign="center" mb={3}>
          <Typography
            variant="h5"
            fontWeight={600}
            className="text-gray-800 dark:text-gray-100"
          >
            Welcome Back
          </Typography>
          <Typography
            variant="body2"
            className="text-gray-500 dark:text-gray-400 mt-1"
          >
            Please sign in to continue
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )}

        <form onSubmit={handleLogin}>
          <TextField
            label="User ID"
            variant="outlined"
            fullWidth
            required
            value={id}
            onChange={(e) => setId(e.target.value)}
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                </InputAdornment>
              ),
            }}
          />

          <TextField
            label="Password"
            variant="outlined"
            fullWidth
            required
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockClosedIcon className="h-5 w-5 text-gray-400" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.5,
              fontWeight: 600,
              borderRadius: "10px",
              bgcolor: "#4f46e5",
              "&:hover": { bgcolor: "#4338ca" },
            }}
          >
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
