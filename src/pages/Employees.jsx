import { useEffect, useState, useMemo } from 'react';
import { Plus, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import EmployeeList from '../components/features/employees/EmployeeList';
import EmployeeForm from '../components/features/employees/EmployeeForm';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { debounce } from '../utils/helpers';

const Employees = () => {
  const { employees, loading, fetchEmployees } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Debounce search input
  useEffect(() => {
    const handler = debounce((value) => {
      setDebouncedSearch(value);
    }, 300);
    handler(searchTerm);
  }, [searchTerm]);

  // Filter employees based on search
  const filteredEmployees = useMemo(() => {
    if (!debouncedSearch.trim()) {
      return employees;
    }

    const search = debouncedSearch.toLowerCase().trim();
    return employees.filter(emp => 
      emp.full_name.toLowerCase().includes(search) ||
      emp.employee_id.toLowerCase().includes(search) ||
      emp.email.toLowerCase().includes(search) ||
      emp.department.toLowerCase().includes(search)
    );
  }, [employees, debouncedSearch]);

  const handleAddEmployee = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleFormSuccess = () => {
    setShowModal(false);
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Employees</h1>
          <p className="text-gray-500 mt-1">
            Manage your organization's employees
          </p>
        </div>
        <Button variant="primary" icon={Plus} onClick={handleAddEmployee}>
          Add Employee
        </Button>
      </div>

      {/* Search and Filters */}
      <Card padding="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, ID, email, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                       placeholder-gray-400"
            />
            {searchTerm && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="text-sm text-gray-500 flex items-center">
            {filteredEmployees.length} of {employees.length} employees
          </div>
        </div>
      </Card>

      {/* Employee List */}
      <EmployeeList
        employees={filteredEmployees}
        loading={loading}
        onAddEmployee={handleAddEmployee}
      />

      {/* Add Employee Modal */}
      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title="Add New Employee"
      >
        <EmployeeForm
          onSuccess={handleFormSuccess}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default Employees;
