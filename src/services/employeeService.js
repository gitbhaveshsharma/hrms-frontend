import api from "./api";

export const employeeService = {
  // GET /api/employees - Get all employees
  getAllEmployees: async () => {
    return await api.get("/api/employees");
  },

  // GET /api/employees/{id} - Get single employee
  getEmployeeById: async (id) => {
    return await api.get(`/api/employees/${id}`);
  },

  // POST /api/employees - Create employee
  // Body: { employee_id, full_name, email, department }
  createEmployee: async (employeeData) => {
    return await api.post("/api/employees", employeeData);
  },

  // DELETE /api/employees/{id} - Delete employee
  deleteEmployee: async (id) => {
    return await api.delete(`/api/employees/${id}`);
  },
};

export default employeeService;
