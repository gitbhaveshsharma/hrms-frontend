import { format, parseISO, isValid } from "date-fns";
import { DISPLAY_DATE_FORMAT, DISPLAY_DATETIME_FORMAT } from "./constants";

// Format date string to display format
export const formatDate = (dateString) => {
  if (!dateString) return "-";
  try {
    const date =
      typeof dateString === "string" ? parseISO(dateString) : dateString;
    if (!isValid(date)) return "-";
    return format(date, DISPLAY_DATE_FORMAT);
  } catch {
    return "-";
  }
};

// Format datetime string to display format
export const formatDateTime = (dateString) => {
  if (!dateString) return "-";
  try {
    const date =
      typeof dateString === "string" ? parseISO(dateString) : dateString;
    if (!isValid(date)) return "-";
    return format(date, DISPLAY_DATETIME_FORMAT);
  } catch {
    return "-";
  }
};

// Get today's date in YYYY-MM-DD format
export const getTodayDate = () => {
  return format(new Date(), "yyyy-MM-dd");
};

// Get current date object
export const getCurrentDate = () => {
  return new Date();
};

// Calculate attendance statistics from records
export const getAttendanceStats = (attendanceRecords) => {
  if (!attendanceRecords || !Array.isArray(attendanceRecords)) {
    return { present: 0, absent: 0, total: 0, percentage: 0 };
  }

  const present = attendanceRecords.filter(
    (r) => r.status === "Present",
  ).length;
  const absent = attendanceRecords.filter((r) => r.status === "Absent").length;
  const total = attendanceRecords.length;
  const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0;

  return { present, absent, total, percentage };
};

// Filter today's attendance records
export const filterTodayAttendance = (attendanceRecords) => {
  if (!attendanceRecords || !Array.isArray(attendanceRecords)) {
    return [];
  }

  const today = getTodayDate();
  return attendanceRecords.filter((record) => record.date === today);
};

// Get recent records (last n records)
export const getRecentRecords = (records, count = 5) => {
  if (!records || !Array.isArray(records)) {
    return [];
  }
  return records.slice(-count).reverse();
};

// Truncate text with ellipsis
export const truncateText = (text, maxLength = 30) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

// Generate initials from name
export const getInitials = (name) => {
  if (!name) return "??";
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

// Get status badge class
export const getStatusBadgeClass = (status) => {
  switch (status) {
    case "Present":
      return "bg-green-100 text-green-800";
    case "Absent":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Debounce function for search inputs
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};
