import { useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Users, UserCheck, UserX, TrendingUp, Plus, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StatsCard from '../components/features/dashboard/StatsCard';
import RecentActivity from '../components/features/dashboard/RecentActivity';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import { PageLoader } from '../components/ui/Loader';
import { filterTodayAttendance, getAttendanceStats } from '../utils/helpers';
import { ROUTES } from '../utils/constants';

const Dashboard = () => {
  const { employees, attendance, loading, fetchEmployees, fetchAttendance } = useApp();

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, [fetchEmployees, fetchAttendance]);

  // Calculate today's attendance stats
  const todayAttendance = useMemo(() => {
    return filterTodayAttendance(attendance);
  }, [attendance]);

  const todayStats = useMemo(() => {
    return getAttendanceStats(todayAttendance);
  }, [todayAttendance]);

  if (loading && employees.length === 0 && attendance.length === 0) {
    return <PageLoader />;
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            Welcome to HRMS Lite - Your HR management solution
          </p>
        </div>
        <div className="flex gap-3">
          <Link to={ROUTES.EMPLOYEES}>
            <Button variant="outline" icon={Plus}>
              Add Employee
            </Button>
          </Link>
          <Link to={ROUTES.ATTENDANCE}>
            <Button variant="primary" icon={Calendar}>
              Mark Attendance
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Employees"
          value={employees.length}
          icon={Users}
          color="primary"
          subtitle="Active employees"
        />
        <StatsCard
          title="Present Today"
          value={todayStats.present}
          icon={UserCheck}
          color="success"
          subtitle={`${todayStats.percentage}% attendance`}
        />
        <StatsCard
          title="Absent Today"
          value={todayStats.absent}
          icon={UserX}
          color="danger"
          subtitle="Not marked present"
        />
        <StatsCard
          title="Attendance Rate"
          value={`${todayStats.percentage}%`}
          icon={TrendingUp}
          color={Number(todayStats.percentage) >= 80 ? 'success' : 'warning'}
          subtitle="Today's rate"
        />
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <div className="space-y-3">
            <Link to={ROUTES.EMPLOYEES} className="block">
              <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                <div className="p-2 bg-primary-100 rounded-lg">
                  <Users className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Manage Employees</p>
                  <p className="text-sm text-gray-500">Add, view, or remove employees</p>
                </div>
              </div>
            </Link>
            <Link to={ROUTES.ATTENDANCE} className="block">
              <div className="flex items-center gap-3 p-4 rounded-lg border border-gray-200 hover:border-success-500 hover:bg-success-50 transition-colors">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Calendar className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Mark Attendance</p>
                  <p className="text-sm text-gray-500">Record daily attendance</p>
                </div>
              </div>
            </Link>
          </div>
        </Card>

        {/* Recent Activity - spans 2 columns on large screens */}
        <div className="lg:col-span-2">
          <RecentActivity attendance={attendance} title="Recent Attendance Activity" />
        </div>
      </div>

      {/* Today's Summary */}
      {todayAttendance.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Today's Attendance Summary</span>
              <span className="text-sm font-normal text-gray-500">
                {todayAttendance.length} records
              </span>
            </CardTitle>
          </CardHeader>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {todayAttendance.slice(0, 8).map((record) => (
              <div
                key={record.id}
                className={`
                  p-3 rounded-lg border
                  ${record.status === 'Present' 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                  }
                `}
              >
                <p className="font-medium text-sm text-gray-900 truncate">
                  {record.employee_name || 'Unknown'}
                </p>
                <p className="text-xs text-gray-500">{record.employee_code}</p>
                <span
                  className={`
                    inline-block mt-1 px-2 py-0.5 rounded text-xs font-medium
                    ${record.status === 'Present' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                    }
                  `}
                >
                  {record.status}
                </span>
              </div>
            ))}
          </div>
          {todayAttendance.length > 8 && (
            <div className="mt-4 text-center">
              <Link to={ROUTES.ATTENDANCE}>
                <Button variant="outline" size="sm">
                  View All ({todayAttendance.length} records)
                </Button>
              </Link>
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
