import React from "react";
import {
  FaTachometerAlt,
  FaUserMd,
  FaCalendarAlt,
  FaChartLine,
} from "react-icons/fa";
import {
  Drawer,
  Box,
  Typography,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function Sidebar({ isOpen, toggleSidebar }) {
  // FIXED: Get user & logout also
  const { user, logout, cookieNames } = useAuth();

  console.log("Cookies:", cookieNames);

  const location = useLocation();
  const role = user?.role;

  const isActive = (path) => location.pathname === path;

  // Menus
  const adminMenu = [
    { to: "/PrescriptionsList", icon: <FaUserMd />, label: "Prescriptions" },
    { to: "/AppointmentPage", icon: <FaCalendarAlt />, label: "Appointments" },
    { to: "/layouts", icon: <FaChartLine />, label: "Layouts" },
  ];

  const doctorMenu = [
    { to: "/AppointmentPage", icon: <FaCalendarAlt />, label: "Appointments" },
    { to: "/PrescriptionsList", icon: <FaUserMd />, label: "Prescriptions" },
  ];

  const patientMenu = [
    { to: "/PrescriptionsList", icon: <FaUserMd />, label: "My Prescriptions" },
  ];

  // Cookie-based role detection
  const AllRole = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name !== "");

  console.log("AllRole", AllRole);

  let visibleLinks = [];
  let dashboardLink = "/";

  if (AllRole.includes("hospital-admin") || AllRole.includes("super-admin")) {
    visibleLinks = adminMenu;
    dashboardLink = "/super-admin";
  } else if (AllRole.includes("doctor")) {
    visibleLinks = doctorMenu;
    dashboardLink = "/doctordash";
  } else if (AllRole.includes("patient")) {
    visibleLinks = patientMenu;
    dashboardLink = "/Patientdash";
  }

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={isOpen}
      sx={{
        "& .MuiDrawer-paper": {
          width: 260,
          boxSizing: "border-box",
          transition: "all 0.3s ease",
          backgroundColor: "transparent",
          borderRight: "none",
        },
      }}
      className="dark:bg-gray-800 bg-white dark:text-gray-100 text-gray-900 border-r border-gray-200 dark:border-gray-700"
    >
      {/* Header */}
      <Box className="flex items-center justify-between px-5 py-3 border-b border-gray-200 dark:border-gray-700">
        <Typography variant="h6" fontWeight={600}>
          {role ? `${role.toUpperCase()} Panel` : "Dashboard"}
        </Typography>

        <IconButton onClick={toggleSidebar} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Main Menu Label */}
      <Typography
        variant="caption"
        className="px-5 mt-4 mb-2 uppercase font-semibold text-gray-500 dark:text-gray-400 tracking-wide"
      >
        Main Menu
      </Typography>

      {/*    List */}
      <List sx={{ px: 1 }}>
        <ListItemButton
          component={Link}
          to={dashboardLink}
          selected={isActive(dashboardLink)}
        >
          <ListItemIcon>
            <FaTachometerAlt />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <Divider className="my-2" />

        {visibleLinks.map((item) => (
          <ListItemButton
            key={item.label}
            component={Link}
            to={item.to}
            selected={isActive(item.to)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>

      {/* Footer */}
      <Box className="mt-auto p-4 border-t">
        {user ? (
          <Button variant="outlined" fullWidth onClick={logout}>
            Logout
          </Button>
        ) : (
          <Typography variant="caption" className="block text-center">
            No user logged in
          </Typography>
        )}
      </Box>
    </Drawer>
  );
}
