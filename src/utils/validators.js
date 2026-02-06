// Form validation functions matching backend requirements

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateEmployeeId = (employeeId) => {
  // Alphanumeric, 3-20 characters
  const regex = /^[A-Za-z0-9]{3,20}$/;
  return regex.test(employeeId);
};

export const validateFullName = (name) => {
  // 2-100 characters, letters and spaces only
  const regex = /^[A-Za-z\s]{2,100}$/;
  return regex.test(name.trim());
};

export const validateDate = (date) => {
  if (!date) return false;
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  return selectedDate <= today;
};

export const validateEmployeeForm = (formData) => {
  const errors = {};

  // Employee ID validation
  if (!formData.employee_id || formData.employee_id.trim() === "") {
    errors.employee_id = "Employee ID is required";
  } else if (!validateEmployeeId(formData.employee_id.trim())) {
    errors.employee_id = "Employee ID must be 3-20 alphanumeric characters";
  }

  // Full name validation
  if (!formData.full_name || formData.full_name.trim() === "") {
    errors.full_name = "Full name is required";
  } else if (!validateFullName(formData.full_name)) {
    errors.full_name =
      "Full name must be 2-100 characters, letters and spaces only";
  }

  // Email validation
  if (!formData.email || formData.email.trim() === "") {
    errors.email = "Email is required";
  } else if (!validateEmail(formData.email.trim())) {
    errors.email = "Please enter a valid email address";
  }

  // Department validation
  if (!formData.department || formData.department === "") {
    errors.department = "Please select a department";
  }

  return errors;
};

export const validateAttendanceForm = (formData) => {
  const errors = {};

  // Employee selection validation
  if (!formData.employee_id || formData.employee_id === "") {
    errors.employee_id = "Please select an employee";
  }

  // Date validation
  if (!formData.date || formData.date === "") {
    errors.date = "Date is required";
  } else if (!validateDate(formData.date)) {
    errors.date = "Cannot mark attendance for future dates";
  }

  // Status validation
  if (!formData.status || formData.status === "") {
    errors.status = "Please select attendance status";
  }

  return errors;
};

// Check if there are any validation errors
export const hasErrors = (errors) => {
  return Object.keys(errors).length > 0;
};
