# Skill Bridge – Intelligent Peer to Peer Learning Platform

Skill Bridge is a full-stack web application where users can share and exchange skills with each other. Users add the skills they can teach and the skills they want to learn. The system automatically finds and connects users with matching skills — and now includes real-time messaging, editable user profiles, skill deletion, search, and a polished UI with toast notifications.

---

## Features

### User Features
- User Registration (with email format and password strength validation)
- User Login with session stored in localStorage
- Add Skills (what you teach + what you want to learn)
- Skills Marketplace — browse all skills with search and tab filtering
- Bidirectional Skill Matching (both users must complement each other)
- User Profile Page (view, edit bio, phone, and avatar)
- Profile Completeness Tracker (calculates based on Basic Info, Email, Bio, Avatar, Skills)
- View Other Users' Profiles
- Delete Your Own Skills
- In-App Messaging (send, receive, conversation history)
- Mark Messages as Read
- Favorite Skills (UI-side)
- Animated Dashboard with quick-action cards
- Sidebar Navigation with active state highlighting
- Toast Notification System (success, error, info)
- Responsive design for mobile and desktop

### Admin Features
- Admin Portal with Authentication (separate from user portal)
- Admin Registration with Secret Key validation
- Admin Login & Logout
- Admin Dashboard with Statistics Tab (total users, skills, admins, messages, blocked users)
- User Management (view all users, search, block/unblock, delete with cascade)
- Skill Management (view all skills, search, delete)
- Real-time data updates with refresh button

---

## Tech Stack

### Frontend
- React.js (with React Router v6)
- CSS (custom per-page stylesheets)
- react-icons (Feather Icons via `react-icons/fi`)

### Backend
- Node.js
- Express.js

### Database
- MySQL (`mysql2` driver)

### Server
- XAMPP (Apache + MySQL)

---

## Project Structure

```
Skill-Bridge/
│
├── backend
│   ├── server.js          # All API routes and business logic
│   ├── db.js              # MySQL connection setup
│   └── package.json
│
└── frontend
    ├── public
    └── src
        ├── App.js                    # Routes and app entry point
        ├── pages
        │   ├── Login.js              # User login page
        │   ├── Register.js           # User registration page
        │   ├── AdminLogin.js         # Admin login page
        │   ├── AdminRegister.js      # Admin registration page (requires secret key)
        │   ├── AdminDashboard.js     # Admin control panel
        │   ├── Dashboard.js          # User home dashboard with quick actions
        │   ├── AddSkill.js           # Add a teach/learn skill
        │   ├── ViewSkills.js         # Browse all skills (with search + tabs)
        │   ├── SkillMatch.js         # View bidirectional skill matches
        │   ├── Profile.js            # View and edit user profile with completeness tracker
        │   └── Messages.js           # In-app chat with another user
        └── components
            ├── Navbar.js             # Sidebar navigation for users
            ├── Layout.js             # Page wrapper with navbar
            └── Toast.js              # Toast notification system
```

---

## How to Run the Project

### Step 1 – Install Required Software

Make sure the following are installed:

- Node.js
- XAMPP
- MySQL Workbench
- Git
- VS Code (recommended)

---

### Step 2 – Start XAMPP Server

Open **XAMPP Control Panel** and start:

```
Apache
MySQL
```

---

### Step 3 – Setup Database (MySQL Workbench)

Open **MySQL Workbench** and run the following queries.

#### Create Database

```sql
CREATE DATABASE skillswap;
USE skillswap;
```

#### Create Users Table

```sql
CREATE TABLE users (
  id       INT AUTO_INCREMENT PRIMARY KEY,
  name     VARCHAR(100),
  email    VARCHAR(100),
  password VARCHAR(100),
  bio      TEXT,
  phone    VARCHAR(20),
  avatar   LONGTEXT,
  role     VARCHAR(20) DEFAULT 'user',
  status   VARCHAR(20) DEFAULT 'active'
);
```

> `avatar` stores the profile image as a base64 string uploaded from the browser.  
> `role` can be `'user'` or `'admin'` - used to distinguish between regular users and administrators.  
> `status` can be `'active'` or `'blocked'` - admins can block users to restrict their access.

#### Create Skills Table

```sql
CREATE TABLE skills (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  user_id     INT,
  skill_name  VARCHAR(100),
  skill_type  VARCHAR(50),
  learn_skill VARCHAR(100)
);
```

#### Create Messages Table

```sql
CREATE TABLE messages (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  sender_id   INT,
  receiver_id INT,
  message     TEXT,
  timestamp   DATETIME,
  read_status BOOLEAN DEFAULT false
);
```

---

### Step 4 – Configure Database Connection

Inside the `backend` folder, open `db.js` and update with your MySQL credentials:

```javascript
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",           // Default XAMPP MySQL password is empty
  database: "skillswap"
});

module.exports = db;
```

> ⚠️ Never commit your real password to GitHub. Use a `.env` file to store credentials securely.

---

### Step 5 – Install Backend Dependencies

```bash
cd backend
npm install
```

Make sure these packages are installed:

```bash
npm install express mysql2 cors
```

---

### Step 6 – Run Backend Server

```bash
node server.js
```

If successful, you will see:

```
MySQL Connected
Server running on port 5000
```

Backend runs at: `http://localhost:5000`

Verify it's working: `http://localhost:5000/test`

---

### Step 7 – Install Frontend Dependencies

```bash
cd frontend
npm install
```

Install required packages if not already present:

```bash
npm install axios react-router-dom react-icons
```

---

### Step 8 – Run React Frontend

```bash
npm start
```

The app will open at: `http://localhost:3000`

---

## Pages & Routes

### User Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Login | Sign in to your account |
| `/register` | Register | Create a new account |
| `/dashboard` | Dashboard | Quick action cards and stats |
| `/addskill` | Add Skill | Submit a skill to teach and one to learn |
| `/skills` | View Skills | Browse all skills with search and tab filters |
| `/match` | Skill Match | See bidirectional skill matches |
| `/profile` | Profile | View and edit your own profile with completeness tracker |
| `/profile/:userId` | Profile | View another user's profile |
| `/messages/:userId` | Messages | Chat with a specific user |

### Admin Routes

| Route | Page | Description |
|-------|------|-------------|
| `/adminlogin` | Admin Login | Sign in as an administrator |
| `/adminregister` | Admin Register | Create a new admin account (requires secret key) |
| `/admin/dashboard` | Admin Dashboard | Full control panel for user & skill management |

> All user routes except `/` and `/register` are wrapped in the `Layout` component which renders the sidebar Navbar.  
> All admin routes are separate from the user portal with their own authentication.

---

## API Endpoints

### User Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/register` | Register a new user (validates email format + password strength) |
| POST | `/login` | Log in an existing user, returns full user object |

#### Registration Validation Rules
- Email must be a valid format (e.g. `user@example.com`)
- Password must be **at least 8 characters** and contain **at least one special character** from `!@#$%^&*`

---

### Admin Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/adminRegister` | Register a new admin (requires secret key: `skillbridge_admin_2024`) |
| POST | `/adminLogin` | Log in as an admin, returns admin user object |

---

### User Profile

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/user/:id` | Get a user's details by ID |
| PUT | `/user/:id` | Update profile fields: `bio`, `phone`, `avatar` (partial update supported) |

---

### Skills Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/addSkill` | Add a skill with `user_id`, `skill_name`, `learn_skill` |
| GET | `/skills` | Get all skills joined with user name and email |
| GET | `/userSkills/:userId` | Get all skills for a specific user |
| DELETE | `/skill/:id` | Delete a skill by its ID |

---

### Skill Matching

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/match` | Find bidirectional skill matches for logged-in user using a self-join |

---

### Messaging

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/sendMessage` | Send a message (`sender_id`, `receiver_id`, `message`) |
| GET | `/messages/:userId/:otherUserId` | Get full conversation between two users |
| GET | `/conversations/:userId` | List all conversations for a user with last message preview |
| PUT | `/message/:messageId/read` | Mark a specific message as read |

---

### Admin Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/users` | Get all regular users (excludes admins) |
| GET | `/admin/skills` | Get all skills in the system |
| GET | `/admin/stats` | Get statistics (total users, skills, admins, messages, blocked users) |
| DELETE | `/admin/user/:id` | Delete a user and all their skills (cascade delete) |
| PUT | `/admin/user/:id/block` | Block or unblock a user (requires `shouldBlock` boolean) |
| DELETE | `/admin/skill/:id` | Delete a specific skill |

---

### Utility

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/test` | Check if the backend is running |

---

## Skill Matching Logic

The matching system uses a **bidirectional self-join** on the skills table. Both users must complement each other — what one teaches must be what the other wants to learn, and vice versa. Only the logged-in user's matches are returned.

```
User A (ID=1): Can teach Python   |  Wants to learn Music
User B (ID=2): Can teach Music    |  Wants to learn Python
→ MATCH FOUND ✅
```

**Matching Rules:**
- Both users must have complementary skills (bidirectional)
- A user cannot match with themselves
- Both users must have active status (blocked users are excluded)
- Only exact skill name matches are considered

From the **Find Match** page, you can:
- **View Profile** - Visit the matched user's profile
- **Message Match** - Open a direct chat with the matched user

---

## Profile Completeness Tracker

The user profile includes a **Completeness Score** that tracks how complete your profile is:

| Item | Weight | Condition |
|------|--------|-----------|
| Basic Information | 20% | Name and email provided |
| Email Verified | 20% | Email field filled |
| Bio | 20% | Bio text added |
| Avatar | 20% | Profile picture uploaded |
| Skills | 20% | At least one skill added |

The score calculates dynamically based on your profile data (max 100%).

---

## Admin Dashboard Features

The admin portal provides comprehensive platform management:

### Statistics Tab
- **Total Users** - Count of all regular users (excludes admins)
- **Total Skills** - Count of all skills in the system
- **Total Admins** - Count of admin accounts
- **Total Messages** - Count of all messages exchanged
- **Blocked Users** - Count of users with 'blocked' status

### Users Tab
- **View All Users** - Searchable table of all regular users
- **Block/Unblock** - Restrict or restore user access
- **Delete User** - Remove user and cascade delete all their skills
- **Search** - Filter users by name or email

### Skills Tab
- **View All Skills** - Searchable table of all skills in the system
- **Delete Skill** - Remove a skill from the marketplace
- **Search** - Filter skills by name or user

---

## Frontend Components

### Toast Notification System
A global `ToastProvider` wraps the entire app in `App.js`. Any page can call `useToast()` to trigger a notification:

```javascript
const { showToast } = useToast()
showToast("Skill added successfully!", "success", 3000)
showToast("Something went wrong", "error")
```

Supported types: `success`, `error`, `info`

### Navbar (Sidebar) - User Portal
- Highlights the currently active route
- Shows logged-in user's name and avatar
- Listens for `userDataUpdated` event to refresh avatar live after profile edits
- Logout clears localStorage and redirects to login
- Link to admin portal available on login page

### Layout
Wraps all protected user pages with the Navbar sidebar. Auth pages (Login, Register, AdminLogin, AdminRegister) do not use the Layout.

### Admin Pages
- **AdminLogin.js** - Separate login page for administrators with link to user login
- **AdminRegister.js** - Admin account creation with secret key validation and link to user registration
- **AdminDashboard.js** - Full admin control panel with tabbed interface (Statistics, Users, Skills)

---

## Key Implementation Details

### User Role System
- Users are assigned `role='user'` on registration
- Admins are assigned `role='admin'` on registration
- The role field enables separation between user and admin accounts in queries

### User Status System
- New users have `status='active'` by default
- Admins can set `status='blocked'` to prevent a user from accessing the platform
- Blocked users are filtered out from match results

### Admin Secret Key
- Admin registration requires the secret key: `skillbridge_admin_2024`
- This is stored as a constant in `server.js` and validated on registration
- Only users with the correct key can create admin accounts

### Cascade Delete
- When an admin deletes a user, all their skills are automatically deleted
- This ensures data integrity and prevents orphaned skill records

---

---

## Future Improvements

- Real-time messaging with WebSockets (Socket.io)
- Unread message badge in the navbar
- Skill rating and review system
- Notifications for new matches
- Password hashing with bcrypt instead of plaintext storage
- JWT-based authentication and protected routes
- Environment variable support with `.env` for sensitive credentials
- Pagination for skills and messages
- Cascade delete messages when a user is deleted
- Email verification for new accounts
- Two-factor authentication for admin accounts
- Activity logs for admin actions
- User profile visibility settings
- Skill categories and tags
- Admin export functionality (CSV/Excel for users and skills)