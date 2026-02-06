import { Mail, Building, Trash2, Calendar } from 'lucide-react';
import Card from '../../ui/Card';
import Button from '../../ui/Button';
import { formatDateTime, getInitials } from '../../../utils/helpers';

const EmployeeCard = ({ employee, onDelete }) => {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
            <span className="text-lg font-semibold text-primary-700">
              {getInitials(employee.full_name)}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{employee.full_name}</h3>
            <p className="text-sm text-gray-500">{employee.employee_id}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="text-danger-500 hover:text-danger-700 hover:bg-danger-50"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="mt-4 space-y-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Mail className="w-4 h-4 text-gray-400" />
          <span className="truncate">{employee.email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Building className="w-4 h-4 text-gray-400" />
          <span>{employee.department}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>Added {formatDateTime(employee.created_at)}</span>
        </div>
      </div>
    </Card>
  );
};

export default EmployeeCard;
