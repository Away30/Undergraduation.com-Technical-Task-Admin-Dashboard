# University CRM Dashboard

A comprehensive internal CRM dashboard for managing university admissions and student interactions. Built for undergraduation.com to help track student engagement, application progress, and communication history.

## 👨‍💻 Author
**Leqi Chen** - Full Stack Developer  
*Built for Undergraduation.com Technical Task*

## 🚀 Quick Start

**One-Command Setup:**
```bash
./start.sh
```

This will automatically:
- Install all dependencies
- Start both frontend and backend servers
- Seed the database with demo data
- Open the application in your browser

**Alternative Start Methods:**
```bash
# Node.js version (cross-platform)
node start.js

# Windows
start.bat
```

For detailed setup instructions, see [START_GUIDE.md](./START_GUIDE.md)

## ✅ Project Status
**COMPLETED** - All requirements from the technical task have been implemented:
- ✅ Student Directory with filtering and search
- ✅ Individual Student Profiles with timeline and communications
- ✅ Communication tracking and logging
- ✅ Internal notes management
- ✅ Task management system
- ✅ Dashboard analytics and insights
- ✅ One-command startup scripts
- ✅ Complete API documentation
- ✅ Responsive design and modern UI

## 🚀 Features

### Core Functionality
- **Student Directory**: Searchable and filterable table of all students
- **Individual Student Profiles**: Detailed view with timeline, communications, notes, and tasks
- **Dashboard Analytics**: Overview of student stats and engagement metrics
- **Communication Tracking**: Log and view all student communications
- **Internal Notes**: Add and manage team notes about students
- **Task Management**: Create and track follow-up tasks
- **Real-time Data**: Firebase integration for live updates

### Key Views
1. **Dashboard**: Summary statistics and quick actions
2. **Student Directory**: List view with advanced filtering
3. **Student Profile**: Comprehensive individual student view with:
   - Basic information and application status
   - Interactive timeline of activities
   - Communication history
   - Internal team notes
   - Tasks and reminders

### Filtering & Search
- Search by name, email
- Filter by application status (Exploring, Shortlisting, Applying, Submitted)
- Filter by grade level (9th-12th)
- Filter by country
- Filter by last activity (1 day, 7 days, 30 days, 90 days)

## 🛠 Tech Stack

### Frontend
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **TypeScript** throughout
- **Firebase Firestore** for database
- **Firebase Admin SDK** for server-side operations

### Development Tools
- **ESLint** for code linting
- **TypeScript** strict mode
- **Shared types** between frontend and backend

## 📁 Project Structure

```
university-crm/
├── src/                    # Next.js frontend
│   ├── app/
│   │   ├── page.tsx        # Dashboard
│   │   ├── students/       # Student directory and profiles
│   │   └── layout.tsx      # Main layout
│   ├── components/         # Reusable components
│   └── lib/               # Utilities and API client
├── backend/               # Express API server
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── services/      # Database services
│   │   ├── utils/         # Mock data generators
│   │   └── config/        # Firebase configuration
├── shared/                # Shared TypeScript types
└── README.md
```

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project (optional - mock data available)

### 1. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

### 2. Environment Configuration

Create `backend/.env` file:
```env
PORT=3001
NODE_ENV=development

# Firebase Configuration (optional - defaults work for development)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY=your-private-key
FIREBASE_DATABASE_URL=your-database-url

# Frontend URL
FRONTEND_URL=http://localhost:3000

# JWT Secret
JWT_SECRET=your-jwt-secret-here
```

### 3. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 4. Seed Demo Data

Once both servers are running, seed the database with mock data:

```bash
curl -X POST http://localhost:3001/api/seed/full \
  -H "Content-Type: application/json" \
  -d '{"studentCount": 50}'
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## 📊 API Endpoints

### Students
- `GET /api/students` - Get all students with filtering and pagination
- `GET /api/students/:id` - Get individual student
- `PUT /api/students/:id` - Update student

### Interactions
- `GET /api/interactions/:studentId` - Get student interactions
- `POST /api/interactions` - Add new interaction

### Communications
- `GET /api/communications/:studentId` - Get student communications
- `POST /api/communications` - Log new communication
- `POST /api/communications/trigger-email` - Send mock email

### Notes
- `GET /api/notes/:studentId` - Get student notes
- `POST /api/notes` - Add new note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### Tasks
- `GET /api/tasks/:studentId` - Get student tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Development
- `POST /api/seed/full` - Generate complete mock dataset

## 🎯 Key Data Points Tracked

Based on typical student platform interactions:

- **Student Demographics**: Name, email, phone, grade, country
- **Application Status**: Exploring → Shortlisting → Applying → Submitted
- **Engagement Metrics**: Login frequency, session time, profile completeness
- **Activity Timeline**: All student interactions and platform usage
- **Communications**: Emails, calls, messages with full history
- **Documents**: Upload tracking and management
- **AI Interactions**: Questions asked to AI assistance
- **Team Notes**: Internal observations and action items
- **Tasks**: Follow-ups, reminders, and team assignments

## 🔮 Future Enhancements

- Real Firebase integration setup
- Email automation with Customer.io
- Advanced analytics and reporting
- Student segmentation and tagging
- Bulk actions for student management
- Real-time notifications
- Mobile responsive optimizations
- Export functionality for data

## 🧪 Testing

```bash
# Frontend
npm run build
npm run lint

# Backend
cd backend
npm run build
npm run dev
```

## 📝 Notes

- This is a development version with mock Firebase credentials
- Email sending is simulated (logs to console)
- All data is generated for demonstration purposes
- The app is designed to handle real Firebase integration with minimal changes

## 🚀 Deployment

For production deployment:

1. Set up proper Firebase project
2. Configure environment variables
3. Build both frontend and backend
4. Deploy backend to your preferred service
5. Deploy frontend to Vercel/Netlify
6. Update API URLs in configuration



---
