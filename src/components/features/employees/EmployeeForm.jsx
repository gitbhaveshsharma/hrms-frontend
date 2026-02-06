import { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import Input from '../../ui/Input';
import Select from '../../ui/Select';
import Button from '../../ui/Button';
import { DEPARTMENTS } from '../../../utils/constants';
import { validateEmployeeForm, hasErrors } from '../../../utils/validators';

const EmployeeForm = ({ onSuccess, onCancel }) => {
  const { addEmployee } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    employee_id: '',
    full_name: '',
    email: '',
    department: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateEmployeeForm(formData);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await addEmployee({
        employee_id: formData.employee_id.trim(),
        full_name: formData.full_name.trim(),
        email: formData.email.trim().toLowerCase(),
        department: formData.department,
      });
      
      // Reset form on success
      setFormData({
        employee_id: '',
        full_name: '',
        email: '',
        department: '',
      });
      setErrors({});
      
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      // Error is handled by context with toast
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Employee ID"
        name="employee_id"
        placeholder="e.g., EMP001"
        value={formData.employee_id}
        onChange={handleChange}
        error={errors.employee_id}
        required
      />

      <Input
        label="Full Name"
        name="full_name"
        placeholder="e.g., John Doe"
        value={formData.full_name}
        onChange={handleChange}
        error={errors.full_name}
        required
      />

      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="e.g., john.doe@company.com"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        required
      />

      <Select
        label="Department"
        name="department"
        placeholder="Select department"
        options={DEPARTMENTS}
        value={formData.department}
        onChange={handleChange}
        error={errors.department}
        required
      />

      <div className="flex gap-3 pt-4">
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
            className="flex-1"
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          variant="primary"
          loading={loading}
          className="flex-1"
        >
          {loading ? 'Adding...' : 'Add Employee'}
        </Button>
      </div>
    </form>
  );
};

export default EmployeeForm;
