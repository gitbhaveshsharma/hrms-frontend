import { useState } from 'react';
import { Calendar, X, RefreshCw } from 'lucide-react';
import Button from '../../ui/Button';
import { getTodayDate } from '../../../utils/helpers';

const AttendanceFilters = ({ onFilterByDate, onClearFilter, loading }) => {
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateChange = (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    if (date) {
      onFilterByDate(date);
    }
  };

  const handleClear = () => {
    setSelectedDate('');
    onClearFilter();
  };

  const handleToday = () => {
    const today = getTodayDate();
    setSelectedDate(today);
    onFilterByDate(today);
  };

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      <div className="flex items-center gap-2">
        <div className="relative">
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="date"
            value={selectedDate}
            onChange={handleDateChange}
            max={getTodayDate()}
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 text-sm
                     focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
                     hover:border-gray-400 transition-colors"
          />
        </div>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={handleToday}
        disabled={loading}
      >
        Today
      </Button>

      {selectedDate && (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleClear}
          disabled={loading}
          icon={X}
        >
          Clear
        </Button>
      )}

      <Button
        variant="ghost"
        size="sm"
        onClick={handleClear}
        disabled={loading}
        icon={RefreshCw}
        className="ml-auto"
      >
        Refresh
      </Button>
    </div>
  );
};

export default AttendanceFilters;
