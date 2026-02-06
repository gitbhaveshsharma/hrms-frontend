// All constants used across the app

export const ATTENDANCE_STATUS = {
  PRESENT: "Present",
  ABSENT: "Absent",
};

export const DEPARTMENTS = [
  "Engineering",
  "HR",
  "Sales",
  "Marketing",
  "Finance",
  "Operations",
  "IT",
  "Customer Support",
  "Legal",
  "Administration",
];

export const DATE_FORMAT = "yyyy-MM-dd";
export const DISPLAY_DATE_FORMAT = "MMM dd, yyyy";
export const DISPLAY_DATETIME_FORMAT = "MMM dd, yyyy HH:mm";

export const ROUTES = {
  HOME: "/",
  EMPLOYEES: "/employees",
  ATTENDANCE: "/attendance",
};

export const API_ENDPOINTS = {
  HEALTH: "/health",
  EMPLOYEES: "/api/employees",
  ATTENDANCE: "/api/attendance",
};

export const STATUS_COLORS = {
  Present: {
    bg: "bg-green-100",
    text: "text-green-800",
    dot: "bg-green-500",
  },
  Absent: {
    bg: "bg-red-100",
    text: "text-red-800",
    dot: "bg-red-500",
  },
};

export const APP_NAME = import.meta.env.VITE_APP_NAME || "HRMS Lite";
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || "1.0.0";
