import { Inbox, Users, Calendar, Search } from 'lucide-react';

const icons = {
  inbox: Inbox,
  users: Users,
  calendar: Calendar,
  search: Search,
};

const EmptyState = ({
  icon = 'inbox',
  title = 'No data found',
  description = 'There are no items to display.',
  action,
  className = '',
}) => {
  const Icon = icons[icon] || Inbox;

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-4 ${className}`}>
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-gray-400" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500 text-center max-w-sm mb-4">
        {description}
      </p>
      {action && action}
    </div>
  );
};

export default EmptyState;
