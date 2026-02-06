import api from "./api";

export const attendanceService = {
  // GET /api/attendance - Get all attendance records
  getAllAttendance: async () => {
    return await api.get("/api/attendance");
  },

  // GET /api/attendance?date=YYYY-MM-DD - Filter by date
  getAttendanceByDate: async (date) => {
    return await api.get("/api/attendance", {
      params: { date },
    });
  },

  // GET /api/attendance/employee/{id} - Get employee's attendance
  getEmployeeAttendance: async (employeeId) => {
    return await api.get(`/api/attendance/employee/${employeeId}`);
  },

  // GET /api/attendance/summary/{id} - Get attendance summary
  getAttendanceSummary: async (employeeId) => {
    return await api.get(`/api/attendance/summary/${employeeId}`);
  },

  // POST /api/attendance - Mark attendance
  // Body: { employee_id, date, status }
  markAttendance: async (attendanceData) => {
    return await api.post("/api/attendance", attendanceData);
  },
};

export default attendanceService;
