import { Clock, User } from 'lucide-react';
import Card, { CardHeader, CardTitle } from '../../ui/Card';
import { StatusBadge } from '../../ui/Badge';
import EmptyState from '../../ui/EmptyState';
import { formatDate } from '../../../utils/helpers';

const RecentActivity = ({ attendance, title = 'Recent Activity' }) => {
  // Get last 5 records, reversed for most recent first
  const recentRecords = attendance
    .slice(-5)
    .reverse();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-gray-500" />
          {title}
        </CardTitle>
      </CardHeader>

      {recentRecords.length === 0 ? (
        <EmptyState
          icon="calendar"
          title="No recent activity"
          description="Recent attendance activity will appear here."
          className="py-8"
        />
      ) : (
        <div className="space-y-4">
          {recentRecords.map((record) => (
            <div
              key={record.id}
              className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {record.employee_name || 'Unknown Employee'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {record.employee_code || record.employee_id} • {formatDate(record.date)}
                  </p>
                </div>
              </div>
              <StatusBadge status={record.status} />
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

export default RecentActivity;
