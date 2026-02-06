import { useEffect, useCallback } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import AttendanceForm from '../components/features/attendance/AttendanceForm';
import AttendanceList from '../components/features/attendance/AttendanceList';
import AttendanceFilters from '../components/features/attendance/AttendanceFilters';
import Card, { CardHeader, CardTitle } from '../components/ui/Card';
import { getAttendanceStats, getTodayDate } from '../utils/helpers';

const Attendance = () => {
  const { 
    employees, 
    attendance, 
    loading, 
    fetchEmployees, 
    fetchAttendance,
    filterAttendanceByDate 
  } = useApp();

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
  }, [fetchEmployees, fetchAttendance]);

  const handleFilterByDate = useCallback(async (date) => {
    await filterAttendanceByDate(date);
  }, [filterAttendanceByDate]);

  const handleClearFilter = useCallback(async () => {
    await fetchAttendance();
  }, [fetchAttendance]);

  const handleFormSuccess = useCallback(() => {
    // Optionally refresh the list
  }, []);

  // Calculate stats
  const stats = getAttendanceStats(attendance);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
          <p className="text-gray-500 mt-1">
            Mark and track employee attendance
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span className="text-gray-600">Present: {stats.present}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="text-gray-600">Absent: {stats.absent}</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mark Attendance Form */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary-600" />
                Mark Attendance
              </CardTitle>
            </CardHeader>
            
            {employees.length === 0 ? (
              <div className="text-center py-6">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">
                  No employees found. Add employees first to mark attendance.
                </p>
              </div>
            ) : (
              <AttendanceForm onSuccess={handleFormSuccess} />
            )}
          </Card>

          {/* Quick Stats */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="text-base">Attendance Summary</CardTitle>
            </CardHeader>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total Records</span>
                <span className="font-semibold text-gray-900">{stats.total}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Present</span>
                <span className="font-semibold text-green-600">{stats.present}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Absent</span>
                <span className="font-semibold text-red-600">{stats.absent}</span>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Attendance Rate</span>
                  <span className={`font-semibold ${
                    Number(stats.percentage) >= 80 
                      ? 'text-green-600' 
                      : Number(stats.percentage) >= 50 
                        ? 'text-yellow-600' 
                        : 'text-red-600'
                  }`}>
                    {stats.percentage}%
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Attendance Records */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-500" />
                Attendance Records
              </CardTitle>
            </CardHeader>
            
            {/* Filters */}
            <AttendanceFilters
              onFilterByDate={handleFilterByDate}
              onClearFilter={handleClearFilter}
              loading={loading}
            />

            {/* Attendance List */}
            <AttendanceList
              attendance={attendance}
              loading={loading}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
