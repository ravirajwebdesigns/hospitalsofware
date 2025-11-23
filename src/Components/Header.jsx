import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  InputBase,
  Paper,
  Tooltip,
  Avatar,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Search as SearchIcon,
  CalendarToday as CalendarIcon,
  MyLocation as LocationIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  Notifications as NotificationsIcon,
  Menu as MenuIcon,
} from "@mui/icons-material";
import { SparklesIcon } from "@heroicons/react/outline";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

export default function Header({ isSidebarOpen, toggleSidebar }) {
  const [darkMode, setDarkMode] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const navigate = useNavigate();
  const open = Boolean(anchorEl);

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    const hospital_admin = Cookies.get("hospital-admin");
    const super_admin = Cookies.get("super-admin");

    console.log("RedirectPage", hospital_admin);
    console.log("super_admin", super_admin);

    if (hospital_admin) {
      Cookies.remove("hospital-admin");
      navigate("/Login");
    } else if (super_admin) {
      Cookies.remove("super-admin");
      navigate("/SuperLogin");
    } else {
      console.log("Cookies not Availble");
    }
  };

  const user = {
    name: "John Doe",
    id: "EMP-1022",
  };

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const html = document.documentElement;

    if (darkMode) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }

    setDarkMode(!darkMode);
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "transparent",
        color: "inherit",
        boxShadow: "none",
      }}
      className="bg-white border-b border-gray-200 dark:border-gray-700 transition-colors"
    >
      <Toolbar className="flex justify-between px-4 py-2">
        {/* Left */}
        <div className="flex items-center gap-3 flex-1">
          {!isSidebarOpen && (
            <IconButton
              onClick={toggleSidebar}
              size="small"
              className="text-black dark:text-gray-300 hover:text-indigo-500"
            >
              <MenuIcon />
            </IconButton>
          )}

          <Paper
            elevation={0}
            className="hidden sm:flex items-center px-3 py-1 rounded-md bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 w-64 transition-colors"
          >
            <SearchIcon
              className="text-black dark:text-gray-400 mr-2"
              fontSize="small"
            />
            <InputBase
              placeholder="Search"
              className="text-sm text-black dark:text-gray-100 w-full"
            />
          </Paper>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          <Tooltip title="AI Assistance">
            <Button
              variant="contained"
              size="small"
              startIcon={<SparklesIcon className="h-4 w-4 text-white" />}
              className="hidden sm:flex normal-case font-medium"
              sx={{
                background: darkMode
                  ? "linear-gradient(90deg, #4f46e5 0%, #000000 100%)"
                  : "linear-gradient(90deg, #000000 0%, #4f46e5 100%)",
                "&:hover": {
                  background: darkMode
                    ? "linear-gradient(90deg, #4338ca 0%, #111111 100%)"
                    : "linear-gradient(90deg, #111111 0%, #4338ca 100%)",
                },
                fontSize: "0.75rem",
                padding: "5px 10px",
                borderRadius: "6px",
              }}
            >
              {darkMode ? "AI (Dark Mode)" : "AI Assistance"}
            </Button>
          </Tooltip>

          <Tooltip title="Calendar">
            <IconButton className="text-black dark:text-gray-300 hover:text-indigo-500">
              <CalendarIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Location">
            <IconButton className="text-black dark:text-gray-300 hover:text-indigo-500">
              <LocationIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            <IconButton
              onClick={toggleTheme}
              className="text-black dark:text-gray-300 hover:text-indigo-500"
            >
              {darkMode ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Notifications">
            <IconButton className="text-black dark:text-gray-300 hover:text-indigo-500">
              <NotificationsIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Avatar
            src="https://via.placeholder.com/32"
            onClick={handleAvatarClick}
            sx={{
              width: 34,
              height: 34,
              cursor: "pointer",
              bgcolor: darkMode ? "#4f46e5" : "#000000",
              border: `2px solid ${darkMode ? "#6366f1" : "#333"}`,
              color: "#fff",
            }}
          />

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem>Name: {user.name}</MenuItem>
            <MenuItem>ID: {user.id}</MenuItem>
            <MenuItem onClick={handleLogout} sx={{ color: "red" }}>
              Logout
            </MenuItem>
          </Menu>
        </div>
      </Toolbar>
    </AppBar>
  );
}
