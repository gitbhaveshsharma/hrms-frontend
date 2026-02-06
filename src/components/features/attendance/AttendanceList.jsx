import { useState, useMemo } from 'react';
import { User, Building, Calendar as CalendarIcon } from 'lucide-react';
import Table, { TableHeader, TableBody, TableRow, TableHead, TableCell } from '../../ui/Table';
import { StatusBadge } from '../../ui/Badge';
import EmptyState from '../../ui/EmptyState';
import Loader from '../../ui/Loader';
import Pagination from '../../ui/Pagination';
import { formatDate } from '../../../utils/helpers';

const ITEMS_PER_PAGE = 20;

const AttendanceList = ({ attendance, loading }) => {
  const [currentPage, setCurrentPage] = useState(1);

  // Sort attendance by most recent first (by date and created_at)
  const sortedAttendance = useMemo(() => {
    if (!attendance || !Array.isArray(attendance)) return [];
    
    return [...attendance].sort((a, b) => {
      // First sort by date (most recent first)
      const dateCompare = new Date(b.date) - new Date(a.date);
      if (dateCompare !== 0) return dateCompare;
      
      // If dates are same, sort by created_at (most recent first)
      return new Date(b.created_at) - new Date(a.created_at);
    });
  }, [attendance]);

  // Paginate attendance records
  const paginatedAttendance = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return sortedAttendance.slice(startIndex, endIndex);
  }, [sortedAttendance, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <Loader text="Loading attendance records..." />;
  }

  if (!attendance || attendance.length === 0) {
    return (
      <EmptyState
        icon="calendar"
        title="No attendance records"
        description="Attendance records will appear here once you start marking attendance."
      />
    );
  }

  return (
    <div className="space-y-4">
      {/* Mobile View - Cards */}
      <div className="md:hidden space-y-3">
        {paginatedAttendance.map((record) => (
          <div
            key={record.id}
            className="bg-white rounded-lg shadow-sm border border-gray-100 p-4"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-primary-700">
                    {record.employee_name?.charAt(0) || 'E'}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">
                    {record.employee_name || 'Unknown'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {record.employee_code || record.employee_id}
                  </p>
                </div>
              </div>
              <StatusBadge status={record.status} />
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <CalendarIcon className="w-4 h-4" />
              {formatDate(record.date)}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View - Table */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow hover={false}>
              <TableHead>Date</TableHead>
              <TableHead>Employee ID</TableHead>
              <TableHead>Employee Name</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedAttendance.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-medium text-gray-900">
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-gray-400" />
                    {formatDate(record.date)}
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">
                  {record.employee_code || record.employee_id}
                </TableCell>
                <TableCell className="text-gray-900">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-primary-700">
                        {record.employee_name?.charAt(0) || 'E'}
                      </span>
                    </div>
                    {record.employee_name || 'Unknown'}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge status={record.status} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalItems={sortedAttendance.length}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default AttendanceList;
