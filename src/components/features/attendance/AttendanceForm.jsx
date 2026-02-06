import { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import Select from '../../ui/Select';
import Input from '../../ui/Input';
import Button from '../../ui/Button';
import { ATTENDANCE_STATUS } from '../../../utils/constants';
import { validateAttendanceForm, hasErrors } from '../../../utils/validators';
import { getTodayDate } from '../../../utils/helpers';

const AttendanceForm = ({ onSuccess }) => {
  const { employees, markAttendance } = useApp();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    employee_id: '',
    date: getTodayDate(),
    status: '',
  });
  const [errors, setErrors] = useState({});

  // Create employee options for select
  const employeeOptions = employees.map(emp => ({
    value: emp.id.toString(),
    label: `${emp.employee_id} - ${emp.full_name}`,
  }));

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
    const validationErrors = validateAttendanceForm(formData);
    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await markAttendance({
        employee_id: parseInt(formData.employee_id),
        date: formData.date,
        status: formData.status,
      });
      
      // Reset form on success
      setFormData({
        employee_id: '',
        date: getTodayDate(),
        status: '',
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
      <Select
        label="Employee"
        name="employee_id"
        placeholder="Select employee"
        options={employeeOptions}
        value={formData.employee_id}
        onChange={handleChange}
        error={errors.employee_id}
        required
      />

      <Input
        label="Date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        error={errors.date}
        max={getTodayDate()}
        required
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status <span className="text-danger-500">*</span>
        </label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="status"
              value={ATTENDANCE_STATUS.PRESENT}
              checked={formData.status === ATTENDANCE_STATUS.PRESENT}
              onChange={handleChange}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-gray-700">Present</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="status"
              value={ATTENDANCE_STATUS.ABSENT}
              checked={formData.status === ATTENDANCE_STATUS.ABSENT}
              onChange={handleChange}
              className="w-4 h-4 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm font-medium text-gray-700">Absent</span>
          </label>
        </div>
        {errors.status && (
          <p className="mt-1 text-sm text-danger-500">{errors.status}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        loading={loading}
        className="w-full"
      >
        {loading ? 'Marking...' : 'Mark Attendance'}
      </Button>
    </form>
  );
};

export default AttendanceForm;
