import { createContext, useContext, useState, useCallback } from 'react';
import employeeService from '../services/employeeService';
import attendanceService from '../services/attendanceService';
import toast from 'react-hot-toast';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all employees
  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await employeeService.getAllEmployees();
      if (response.success) {
        setEmployees(response.data || []);
      }
      return response;
    } catch (err) {
      const errorMessage = err.error || 'Failed to fetch employees';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get single employee by ID
  const getEmployee = useCallback(async (id) => {
    try {
      const response = await employeeService.getEmployeeById(id);
      return response;
    } catch (err) {
      const errorMessage = err.error || 'Failed to fetch employee';
      toast.error(errorMessage);
      throw err;
    }
  }, []);

  // Create new employee
  const addEmployee = useCallback(async (employeeData) => {
    try {
      const response = await employeeService.createEmployee(employeeData);
      if (response.success) {
        setEmployees(prev => [...prev, response.data]);
        toast.success(response.message || 'Employee created successfully');
        return response.data;
      }
    } catch (err) {
      const errorMessage = err.error || 'Failed to create employee';
      toast.error(errorMessage);
      throw err;
    }
  }, []);

  // Delete employee
  const deleteEmployee = useCallback(async (id) => {
    try {
      const response = await employeeService.deleteEmployee(id);
      if (response.success) {
        setEmployees(prev => prev.filter(emp => emp.id !== id));
        toast.success(response.message || 'Employee deleted successfully');
        return response;
      }
    } catch (err) {
      const errorMessage = err.error || 'Failed to delete employee';
      toast.error(errorMessage);
      throw err;
    }
  }, []);

  // Fetch all attendance
  const fetchAttendance = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await attendanceService.getAllAttendance();
      if (response.success) {
        setAttendance(response.data || []);
      }
      return response;
    } catch (err) {
      const errorMessage = err.error || 'Failed to fetch attendance';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Filter attendance by date
  const filterAttendanceByDate = useCallback(async (date) => {
    setLoading(true);
    try {
      const response = await attendanceService.getAttendanceByDate(date);
      if (response.success) {
        setAttendance(response.data || []);
      }
      return response;
    } catch (err) {
      const errorMessage = err.error || 'Failed to filter attendance';
      toast.error(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get employee's attendance
  const getEmployeeAttendance = useCallback(async (employeeId) => {
    try {
      const response = await attendanceService.getEmployeeAttendance(employeeId);
      return response;
    } catch (err) {
      const errorMessage = err.error || 'Failed to fetch employee attendance';
      toast.error(errorMessage);
      throw err;
    }
  }, []);

  // Get attendance summary
  const getAttendanceSummary = useCallback(async (employeeId) => {
    try {
      const response = await attendanceService.getAttendanceSummary(employeeId);
      return response;
    } catch (err) {
      const errorMessage = err.error || 'Failed to fetch attendance summary';
      toast.error(errorMessage);
      throw err;
    }
  }, []);

  // Mark attendance
  const markAttendance = useCallback(async (attendanceData) => {
    try {
      const response = await attendanceService.markAttendance(attendanceData);
      if (response.success) {
        setAttendance(prev => [...prev, response.data]);
        toast.success(response.message || 'Attendance marked successfully');
        return response.data;
      }
    } catch (err) {
      const errorMessage = err.error || 'Failed to mark attendance';
      toast.error(errorMessage);
      throw err;
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Refresh all data
  const refreshData = useCallback(async () => {
    await Promise.all([fetchEmployees(), fetchAttendance()]);
  }, [fetchEmployees, fetchAttendance]);

  const value = {
    // State
    employees,
    attendance,
    loading,
    error,
    // Employee actions
    fetchEmployees,
    getEmployee,
    addEmployee,
    deleteEmployee,
    // Attendance actions
    fetchAttendance,
    filterAttendanceByDate,
    getEmployeeAttendance,
    getAttendanceSummary,
    markAttendance,
    // Utility actions
    clearError,
    refreshData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContext;
