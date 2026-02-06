# HRMS Lite - Frontend

A modern, responsive React frontend for HRMS Lite API - a lightweight Human Resource Management System.

## 🔗 Live Links

| Resource                | Link                                                                                                                 |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Frontend Live**       | [https://hrms-frontend-vert-xi.vercel.app/](https://hrms-frontend-vert-xi.vercel.app/)                               |
| **Backend Live**        | [https://hrms-backend-production-9132.up.railway.app/](https://hrms-backend-production-9132.up.railway.app/)         |
| **Frontend Repository** | [https://github.com/gitbhaveshsharma/hrms-frontend.git](https://github.com/gitbhaveshsharma/hrms-frontend.git)       |
| **Backend Repository**  | [https://github.com/gitbhaveshsharma/hrms-backend.git](https://github.com/gitbhaveshsharma/hrms-backend.git)         |
| **API Documentation**   | [https://hrms-backend-production-9132.up.railway.app/docs](https://hrms-backend-production-9132.up.railway.app/docs) |

## 📱 Badges

![HRMS Lite](https://img.shields.io/badge/HRMS-Lite-blue)
![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)

## 🚀 Features

- **Dashboard** - Overview with statistics and recent activity
- **Employee Management** - Add, view, search, and delete employees with pagination
- **Attendance Tracking** - Mark daily attendance with date filtering and pagination
- **Pagination** - 20 items per page for better performance
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Notifications** - Toast notifications for all operations
- **Form Validation** - Client-side validation matching backend requirements

## 🛠️ Tech Stack

| Technology      | Version | Purpose       |
| --------------- | ------- | ------------- |
| React           | 18.2+   | UI Framework  |
| Vite            | 5.0+    | Build Tool    |
| React Router    | 6.20+   | Routing       |
| Axios           | 1.6+    | HTTP Client   |
| Tailwind CSS    | 3.4+    | Styling       |
| Lucide React    | 0.294+  | Icons         |
| date-fns        | 3.0+    | Date Handling |
| React Hot Toast | 2.4+    | Notifications |

## 📁 Project Structure

```
hrms-frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── logo.svg
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx      # Navigation bar
│   │   │   ├── Footer.jsx      # Footer component
│   │   │   └── Layout.jsx      # Main layout wrapper
│   │   ├── ui/
│   │   │   ├── Button.jsx      # Reusable button
│   │   │   ├── Card.jsx        # Card component
│   │   │   ├── Modal.jsx       # Modal dialog
│   │   │   ├── Table.jsx       # Table component
│   │   │   ├── Input.jsx       # Form input
│   │   │   ├── Select.jsx      # Dropdown select
│   │   │   ├── Loader.jsx      # Loading spinner
│   │   │   ├── Badge.jsx       # Status badges
│   │   │   ├── Pagination.jsx  # Pagination component
│   │   │   ├── EmptyState.jsx  # Empty state display
│   │   │   ├── ErrorMessage.jsx # Error display
│   │   │   └── ConfirmDialog.jsx # Confirmation modal
│   │   └── features/
│   │       ├── employees/
│   │       │   ├── EmployeeForm.jsx  # Add employee form
│   │       │   ├── EmployeeList.jsx  # Employee table/cards
│   │       │   └── EmployeeCard.jsx  # Mobile employee card
│   │       ├── attendance/
│   │       │   ├── AttendanceForm.jsx    # Mark attendance form
│   │       │   ├── AttendanceList.jsx    # Attendance records
│   │       │   └── AttendanceFilters.jsx # Date filters
│   │       └── dashboard/
│   │           ├── StatsCard.jsx      # Statistics card
│   │           └── RecentActivity.jsx # Recent activity list
│   ├── pages/
│   │   ├── Dashboard.jsx    # Home/Dashboard page
│   │   ├── Employees.jsx    # Employee management
│   │   ├── Attendance.jsx   # Attendance tracking
│   │   └── NotFound.jsx     # 404 page
│   ├── services/
│   │   ├── api.js              # Axios configuration
│   │   ├── employeeService.js  # Employee API calls
│   │   └── attendanceService.js # Attendance API calls
│   ├── context/
│   │   └── AppContext.jsx   # Global state management
│   ├── utils/
│   │   ├── constants.js     # App constants
│   │   ├── helpers.js       # Utility functions
│   │   └── validators.js    # Form validation
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── .env                     # Environment variables
├── .env.example             # Example env file
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 📋 Prerequisites

- Node.js 18+ installed
- npm 9+ installed
- Backend API running (or use production API)

## 🔧 Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd hrms-frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure environment:**

   ```bash
   cp .env.example .env
   ```

4. **Update `.env` file:**
   ```env
   VITE_API_BASE_URL=https://hrms-backend-production-9132.up.railway.app
   VITE_APP_NAME=HRMS Lite
   VITE_APP_VERSION=1.0.0
   ```

## 🚀 Running Locally

**Development mode:**

```bash
npm run dev
```

Opens at `http://localhost:3000`

**Production build:**

```bash
npm run build
```

**Preview production build:**

```bash
npm run preview
```

## 🔌 API Endpoints Used

The frontend integrates with the following backend endpoints:

### Health Check

- `GET /health` - API health check

### Employees

- `GET /api/employees` - Get all employees
- `GET /api/employees/{id}` - Get single employee
- `POST /api/employees` - Create employee
- `DELETE /api/employees/{id}` - Delete employee

### Attendance

- `GET /api/attendance` - Get all records
- `GET /api/attendance?date=YYYY-MM-DD` - Filter by date
- `GET /api/attendance/employee/{id}` - Employee's attendance
- `GET /api/attendance/summary/{id}` - Attendance summary
- `POST /api/attendance` - Mark attendance

## 📊 API Response Format

The frontend expects responses in this format:

**Success:**

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

**Error:**

```json
{
  "success": false,
  "error": "Error message",
  "status_code": 400
}
```

## 🎨 Design Decisions

1. **React Context API** - Chosen over Redux for simplicity in a small-medium app
2. **Tailwind CSS** - Utility-first for rapid development and consistency
3. **Axios** - Robust HTTP client with interceptors for error handling
4. **Lucide React** - Modern, lightweight icon library
5. **React Hot Toast** - Simple, customizable notifications
6. **date-fns** - Lightweight alternative to Moment.js

## 🔐 Environment Variables

| Variable            | Description      | Default                 |
| ------------------- | ---------------- | ----------------------- |
| `VITE_API_BASE_URL` | Backend API URL  | `http://localhost:8000` |
| `VITE_APP_NAME`     | Application name | `HRMS Lite`             |
| `VITE_APP_VERSION`  | App version      | `1.0.0`                 |

## 📱 Screenshots

### Dashboard

- Statistics overview (employees, present, absent)
- Quick action cards
- Recent attendance activity

### Employees Page

- Search and filter employees
- Add new employee modal
- Employee cards (mobile) / table (desktop)
- Delete confirmation dialog

### Attendance Page

- Mark attendance form
- Date filter
- Attendance records table
- Summary statistics

## ⚠️ Known Issues

1. No authentication implemented (designed as internal tool)
2. Pagination not implemented for large datasets
3. No offline support

## 🔮 Future Enhancements

- [ ] User authentication
- [x] Pagination for lists (20 items per page)
- [x] Sort attendance by most recent
- [ ] Employee edit functionality
- [ ] Attendance reports/exports
- [ ] Dark mode support
- [ ] PWA support
- [ ] Bulk attendance marking

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Bhavesh Sharma**

- GitHub: [@gitbhaveshsharma](https://github.com/gitbhaveshsharma)

## 🔗 Quick Links

- **Live Application**: [https://hrms-frontend-vert-xi.vercel.app/](https://hrms-frontend-vert-xi.vercel.app/)
- **Backend API**: [https://hrms-backend-production-9132.up.railway.app/](https://hrms-backend-production-9132.up.railway.app/)
- **API Documentation**: [https://hrms-backend-production-9132.up.railway.app/docs](https://hrms-backend-production-9132.up.railway.app/docs)
- **Frontend Repository**: [https://github.com/gitbhaveshsharma/hrms-frontend](https://github.com/gitbhaveshsharma/hrms-frontend)
- **Backend Repository**: [https://github.com/gitbhaveshsharma/hrms-backend](https://github.com/gitbhaveshsharma/hrms-backend)
