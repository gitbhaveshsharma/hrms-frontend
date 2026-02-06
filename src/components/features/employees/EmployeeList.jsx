import { useState } from 'react';
import { Trash2, Mail, Building, User } from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import Table, { TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../ui/Table';
import Button from '../../ui/Button';
import ConfirmDialog from '../../ui/ConfirmDialog';
import EmptyState from '../../ui/EmptyState';
import Loader from '../../ui/Loader';
import EmployeeCard from './EmployeeCard';
import { formatDateTime } from '../../../utils/helpers';

const EmployeeList = ({ employees, loading, onAddEmployee }) => {
  const { deleteEmployee } = useApp();
  const [deleteModal, setDeleteModal] = useState({ open: false, employee: null });
  const [deleting, setDeleting] = useState(false);

  const handleDeleteClick = (employee) => {
    setDeleteModal({ open: true, employee });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.employee) return;
    
    setDeleting(true);
    try {
      await deleteEmployee(deleteModal.employee.id);
      setDeleteModal({ open: false, employee: null });
    } catch (err) {
      // Error handled by context
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ open: false, employee: null });
  };

  if (loading) {
    return <Loader text="Loading employees..." />;
  }

  if (!employees || employees.length === 0) {
    return (
      <EmptyState
        icon="users"
        title="No employees found"
        description="Get started by adding your first employee to the system."
        action={
          onAddEmployee && (
            <Button onClick={onAddEmployee} icon={User}>
              Add Employee
            </Button>
          )
        }
      />
    );
  }

  return (
    <>
      {/* Mobile View - Cards */}
      <div className="md:hidden space-y-4">
        {employees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onDelete={() => handleDeleteClick(employee)}
          />
        ))}
      </div>

      {/* Desktop View - Table */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow hover={false}>
              <TableHead>Employee ID</TableHead>
              <TableHead>Full Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.id}>
                <TableCell className="font-medium text-gray-900">
                  {employee.employee_id}
                </TableCell>
                <TableCell className="text-gray-900">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-primary-700">
                        {employee.full_name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    {employee.full_name}
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">
                  <div className="flex items-center gap-1">
                    <Mail className="w-4 h-4 text-gray-400" />
                    {employee.email}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    <Building className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">{employee.department}</span>
                  </div>
                </TableCell>
                <TableCell className="text-gray-500 text-sm">
                  {formatDateTime(employee.created_at)}
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteClick(employee)}
                    className="text-danger-500 hover:text-danger-700 hover:bg-danger-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteModal.open}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Employee"
        message={`Are you sure you want to delete ${deleteModal.employee?.full_name}? This action cannot be undone.`}
        confirmText="Delete"
        loading={deleting}
      />
    </>
  );
};

export default EmployeeList;
