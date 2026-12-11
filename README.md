# 🎟️ Event Management System

<p align="center">
  A modern, full-stack event management platform built with the MERN stack.
</p>

<p align="center">
  <b>Create Events • Manage Registrations • Generate Tickets • Track Attendees</b>
</p>

---

## 📌 Overview

The **Event Management System** is a full-stack web application designed to simplify the process of creating, publishing, managing, and attending events.

The platform allows organizations to register, create events, customize registration forms, manage ticket categories, and monitor participant registrations through an organization dashboard.

Participants can explore published events, view event details, select available tickets, and register online through a public registration page.

The application also includes an administrative panel for managing platform activities.

It provides a centralized solution for managing the complete event lifecycle — from event creation to participant registration and attendance tracking.

---

## ✨ Key Features

### 🏢 Organization Management
- Organization registration and login.
- Secure authentication using JWT.
- Organization profile management.
- Protected organization dashboard.
- Organization-specific event management.
- Secure access to registrations and event information.

### 📅 Event Management
- Create, update, and delete events.
- Add event title, description, category, date, and time.
- Support for online and offline events.
- Add venue and event location details.
- Upload event banners and images.
- Manage event publishing and unpublishing.
- Generate public event URLs using unique slugs.
- View upcoming and past events.

### 🎨 Landing Page Builder
- Create event landing pages.
- Customize event information and presentation.
- Display event descriptions, banners, and important details.
- Publish event pages for public access.
- Automatically manage registration form publishing with event status.

### 📝 Dynamic Registration Form Builder
- Create registration forms for events.
- Add and manage custom form fields.
- Configure participant information fields.
- Update registration form settings.
- Publish and unpublish registration forms.
- Automatically create and publish a registration form when an event is published, if one does not already exist.
- Automatically unpublish the registration form when its event is unpublished.

### 🎫 Ticket Management
- Create multiple ticket categories.
- Configure ticket names and descriptions.
- Set ticket capacity.
- Track sold and remaining tickets.
- Update ticket information.
- Delete ticket categories.
- Manage ticket availability.

### 👥 Participant Registration
- Public event registration.
- Dynamic registration form submission.
- Participant information management.
- Registration status tracking.
- Unique registration identification.
- Organization-wise registration management.
- Cancel and delete registrations.
- Check-in and check-out functionality.

### 📊 Organization Dashboard
- Total events overview.
- Active events statistics.
- Upcoming and past event information.
- Total participant registrations.
- Recent registration activity.
- Event performance overview.
- Quick access to event creation and management.

### 📈 Analytics
- Event registration statistics.
- Registration trends.
- Visual charts and graphs.
- Event performance monitoring.
- Participant activity overview.

### 🛡️ Admin Panel
- Administrative authentication.
- Protected admin routes.
- Platform-level management.
- Organization and event oversight.
- Registration management.

---

## 🛠️ Technology Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js | Building user interfaces |
| Vite | Frontend development and build tool |
| React Router DOM | Client-side routing |
| Tailwind CSS | Responsive UI styling |
| Redux Toolkit | Application state management |
| Axios | API communication |
| Recharts | Analytics and charts |
| Lucide React | Icons |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| Cookie Parser | Cookie handling |
| Multer | File uploads |
| Cloudinary | Image storage |
| Nodemailer | Email communication |
| Zod | Request validation |
| Helmet | Security headers |
| Express Rate Limit | API rate limiting |

### Development Tools
- Git and GitHub
- Visual Studio Code
- Postman
- MongoDB Atlas
- npm

---

## 🏗️ Project Architecture

The application follows a client-server architecture.

```text
                 ┌──────────────────────┐
                 │      Frontend        │
                 │    React + Vite      │
                 └──────────┬───────────┘
                            │
                            │ HTTP Requests
                            │ Axios
                            ▼
                 ┌──────────────────────┐
                 │       Backend        │
                 │   Node + Express     │
                 └──────────┬───────────┘
                            │
             ┌──────────────┼──────────────┐
             │              │              │
             ▼              ▼              ▼
       ┌──────────┐   ┌───────────┐  ┌────────────┐
       │ MongoDB  │   │Cloudinary │  │ Nodemailer │
       │ Database │   │  Storage  │  │   Emails   │
       └──────────┘   └───────────┘  └────────────┘
```

---

## 📂 Project Structure

```text
Event-Management-System/
│
├── frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   └── events/
│   │   │
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── public/
│   │   │   ├── organization/
│   │   │   └── admin/
│   │   │
│   │   ├── layouts/
│   │   ├── redux/
│   │   │   └── slices/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── routes/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── organizations/
│   │   │   ├── dashboard/
│   │   │   ├── events/
│   │   │   ├── landing-pages/
│   │   │   ├── registration-form/
│   │   │   ├── tickets/
│   │   │   ├── registrations/
│   │   │   └── admin/
│   │   │
│   │   ├── services/
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── server.js
│   │
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/jhunnaroy/Event-ManageSystem.git
```

### 2. Navigate to the Project

```bash
cd Event-Management-System
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

#### Backend Environment Variables

```env
PORT=5001

NODE_ENV=development

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

CLIENT_URL=http://localhost:5173

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

EMAIL_HOST=your_email_host
EMAIL_PORT=your_email_port
EMAIL_USER=your_email_address
EMAIL_PASS=your_email_password
```

Replace the placeholder values with your actual credentials. Use the exact variable names expected by your backend configuration.

Start the backend server:

```bash
npm start
```

The backend will run at:

```text
http://localhost:5001
```

### 4. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

---

## 🔐 Authentication and Security

The application uses several security mechanisms:

- JWT-based authentication.
- Secure password hashing with bcryptjs.
- HTTP-only authentication cookies.
- Protected organization routes.
- Protected administrator routes.
- Organization-level data ownership.
- Request validation using Zod.
- Security headers using Helmet.
- API rate limiting.
- Credential-enabled CORS configuration.

Organization users can access only the events and registrations associated with their organization.

---

## 🔄 Application Workflow

### Organization Workflow

```text
Organization Signup
        |
        ▼
Organization Login
        |
        ▼
Organization Dashboard
        |
        ▼
Create Event
        |
        ▼
Configure Event Details
        |
        ▼
Create Landing Page
        |
        ▼
Configure Registration Form
        |
        ▼
Create Ticket Categories
        |
        ▼
Publish Event
        |
        ▼
Share Public Event Link
        |
        ▼
Manage Registrations
        |
        ▼
Track Participants and Attendance
```

### Participant Workflow

```text
Explore Public Events
        |
        ▼
Open Event Details
        |
        ▼
View Available Tickets
        |
        ▼
Complete Registration Form
        |
        ▼
Submit Registration
        |
        ▼
Receive Registration Confirmation
        |
        ▼
Attend Event
```

---

## 🌐 API Modules

The backend provides REST API modules for the following operations:

| Module | Description |
|---|---|
| Authentication | Organization login, signup, and authentication |
| Organizations | Organization profile and management |
| Dashboard | Dashboard statistics and recent activities |
| Events | Event creation, updating, publishing, and deletion |
| Landing Pages | Event landing page management |
| Registration Forms | Dynamic registration form management |
| Tickets | Ticket category and availability management |
| Registrations | Participant registration and management |
| Admin | Administrative operations |

**Base API URL:**

```text
http://localhost:5001/api
```

---

## 📸 Screenshots

Add screenshots of your actual application here to showcase the interface.

Suggested screenshots:

| Page | Screenshot |
|---|---|
| Home Page | `screenshots/home.png` |
| Organization Login | `screenshots/login.png` |
| Organization Dashboard | `screenshots/dashboard.png` |
| Event Management | `screenshots/events.png` |
| Event Details | `screenshots/event-details.png` |
| Registration Form | `screenshots/registration-form.png` |
| Registrations | `screenshots/registrations.png` |
| Analytics | `screenshots/analytics.png` |
| Admin Dashboard | `screenshots/admin.png` |

Example:

```md
![Dashboard](screenshots/dashboard.png)
```

---

## 🚀 Future Improvements

The project can be extended with additional functionality:

- QR code-based event tickets.
- QR code scanning for participant check-in.
- Automated email reminders.
- Advanced event analytics.
- Event search and filtering.
- Event categories and recommendations.
- Export registrations to Excel and PDF.
- Real-time notifications.
- Calendar integration.
- Multi-language support.
- Advanced role-based access control.
- Payment gateway integration for paid events.

---

## 🤝 Contributing

Contributions are welcome!

If you want to improve this project:

1. Fork the repository.
2. Create a new feature branch.
3. Make your changes.
4. Commit your changes.
5. Push your branch.
6. Open a Pull Request.

```bash
git checkout -b feature/your-feature-name

git add .

git commit -m "Add your feature"

git push origin feature/your-feature-name
```

---

## 👨‍💻 Author

**Jhunna Kumar**

Full Stack Developer | MERN Stack Developer

- GitHub: [@jhunnaroy](https://github.com/jhunnaroy)
- LinkedIn: [Jhunna Kumar](https://www.linkedin.com/in/jhunnakumar2003/)

---

## 📄 License

This project is intended for educational and development purposes.

Add a LICENSE file if you want to distribute the project under a specific open-source license.

---

<p align="center">
  <b>Built with ❤️ using the MERN Stack</b>
</p>

<p align="center">
  ⭐ If you find this project useful, consider giving it a star!
</p>
