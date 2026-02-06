const Table = ({ children, className = '' }) => {
  return (
    <div className="table-container overflow-x-auto">
      <table className={`min-w-full divide-y divide-gray-200 ${className}`}>
        {children}
      </table>
    </div>
  );
};

export const TableHeader = ({ children, className = '' }) => (
  <thead className={`bg-gray-50 ${className}`}>{children}</thead>
);

export const TableBody = ({ children, className = '' }) => (
  <tbody className={`bg-white divide-y divide-gray-200 ${className}`}>{children}</tbody>
);

export const TableRow = ({ children, className = '', onClick, hover = true }) => (
  <tr
    onClick={onClick}
    className={`
      ${hover ? 'hover:bg-gray-50' : ''}
      ${onClick ? 'cursor-pointer' : ''}
      ${className}
    `}
  >
    {children}
  </tr>
);

export const TableHead = ({ children, className = '' }) => (
  <th
    className={`
      px-6 py-3 text-left text-xs font-medium text-gray-500 
      uppercase tracking-wider
      ${className}
    `}
  >
    {children}
  </th>
);

export const TableCell = ({ children, className = '' }) => (
  <td className={`px-6 py-4 whitespace-nowrap text-sm ${className}`}>
    {children}
  </td>
);

export default Table;
