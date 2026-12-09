# Project Scope

## 1. In Scope

The project focuses on developing a personal task management web application, with the initial development phase concentrating exclusively on the frontend.

The application will provide an intuitive user interface that allows users to manage their personal tasks efficiently.

The following features will be implemented:

### 1.1 Authentication UI

- User registration interface.
- User login interface.
- User logout functionality (frontend interaction).
- Form validation.
- Authentication state management on the frontend.
- Protected routes and access control on the frontend.

### 1.2 Task Management

- View personal task list.
- Create a new task.
- Update existing task information.
- Delete a task.
- Mark a task as completed or incomplete.
- View task details.

### 1.3 Task Organization

- Search tasks by task name.
- Filter tasks by completion status.
- Sort tasks by due date.

### 1.4 User Interface

- Responsive web interface.
- Dashboard page.
- Task list page.
- Login and registration pages.
- Create and edit task forms.
- Confirmation dialog for deletion.
- Loading, error, and empty states.
- Reusable UI components.

### 1.5 Frontend Architecture

- Component-based architecture.
- Client-side routing.
- State management.
- API service layer preparation.
- Form handling and validation.
- Environment variable configuration.
- Frontend testing.

### 1.6 Data Handling

- Use mock data or local storage to simulate task data.
- Implement frontend CRUD operations.
- Simulate authentication and user sessions.
- Prepare data models for future backend integration.
- Design API service functions for future REST API integration.

---

## 2. Out of Scope

The following features and responsibilities will not be included in the initial development phase:

### 2.1 Backend Development

- Building a backend server.
- Developing RESTful APIs.
- Implementing server-side authentication.
- Implementing server-side authorization.
- Backend business logic.
- Server-side data validation.

### 2.2 Database Development

- Database design and implementation.
- Database integration.
- Data persistence through a backend database.
- Database query optimization.

### 2.3 Advanced Features

- Team collaboration.
- Shared task management.
- Real-time chat.
- File attachments.
- Calendar synchronization.
- Third-party integrations.
- AI-powered task suggestions.
- Advanced analytics and reporting.
- Mobile native application.

---

## 3. Constraints

- ReactJS will be used as the primary frontend framework.
- The application will be designed primarily for web browsers.
- The initial version focuses on individual users.
- Development time and resources are limited.
- Task data will be managed using mock data or browser storage.
- Authentication will be simulated on the frontend.
- No real backend server or database will be available during the initial development phase.
- The frontend architecture should support future backend integration.
- Sensitive authentication information must not be treated as securely protected by frontend-only mechanisms.

---

## 4. Assumptions

- Each user has their own personal task list.
- Users must go through the simulated login flow before accessing their personal tasks.
- Each task belongs to one user.
- A task contains a name, description, status, and optional due date.
- Mock data or local storage will be used to simulate data persistence.
- Frontend validation will handle basic input validation.
- Authentication and authorization are simulated and are not considered production-secure.
- Future backend development will provide REST APIs for authentication and task management.
- The frontend will be designed to integrate with the future backend without requiring major architectural changes.
