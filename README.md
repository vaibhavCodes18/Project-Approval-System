# 🎓 Project Approval System (Project Hub)

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot)](https://spring.io/projects/spring-boot)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Docker](https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)

A modern, high-performance web application designed to streamline the project lifecycle for students and faculty. It provides a secure, role-based platform for managing project proposals, user authentication, and organizational workflows seamlessly.

---

## ✨ Key Features

- 🔐 **Role-Based Access Control (RBAC):** Distinct dashboards and permissions for **Students**, **Guides**, and **HODs**.
- 📊 **Dynamic Dashboards:** Auto-adjusting UI depending on your role, providing real-time project tracking.
- 🎨 **Premium Aesthetics:** Beautiful, responsive interface with dark-mode support, glassmorphism, and Framer Motion micro-interactions.
- 🛡️ **Robust Security:** Stateless JWT authentication with refresh token rotation.
- 🐳 **Containerized:** Ready-to-deploy using Docker and Docker Compose.

---

## 🛠️ Technology Stack

| **Frontend** | **Backend** | **Infrastructure & Data** |
| :--- | :--- | :--- |
| **React (Vite)** | **Spring Boot 3.5.x** | **MongoDB** |
| Tailwind CSS | Java 17 | **Docker & Docker Compose** |
| Framer Motion | Spring Data MongoDB | JWT (JSON Web Tokens) |
| React Query | Spring Security | Maven / Node.js |
| Radix UI & Lucide | Lombok & Jakarta |

---

## 📂 Architecture & Folder Structure

The project is structured into two main independent modules: **Frontend** and **Backend**.

### ⚛️ Frontend (React)
```text
frontend/
├── src/
│   ├── components/     # Reusable atomic UI components and dashboard views.
│   ├── context/        # AuthContext for global session state management.
│   ├── hooks/          # Custom data-fetching hooks (React Query).
│   ├── lib/            # Utility functions (Tailwind-merge, clsx).
│   ├── pages/          # Full application views (Login, Signup, Dashboards).
│   ├── services/       # Centralized apiService for backend communication.
│   └── index.css       # Global design tokens and Tailwind utility configuration.
├── package.json        # Node.js dependencies and scripts.
└── vite.config.js      # Vite build and dev server configuration.
```

### ☕ Backend (Spring Boot)
```text
backend/
├── src/main/java/com/bit/ProjectApprovalSystem/
│   ├── config/         # App configurations (CORS, DB index, Beans).
│   ├── controller/     # RESTful endpoints.
│   ├── dto/            # Data Transfer Objects mapping request/response bodies.
│   ├── entity/         # MongoDB collection models.
│   ├── enums/          # Hardcoded roles and operational statuses.
│   ├── exception/      # Global error handler and custom exceptions.
│   ├── repository/     # Data access layer (Spring Data MongoDB).
│   ├── security/       # JWT Filters, token handlers, SecurityFilterChain.
│   ├── service/        # Core business and logic processing.
│   └── utils/          # Auxiliary logic and general utilities.
└── pom.xml             # Maven dependencies and build definitions.
```

---

## ⚙️ Setup & Installation

You can spin up this project either via **Docker (Containerized)** or **Locally (Normal Setup)**.

### Prerequisites
- [Docker](https://www.docker.com/) & Docker Compose *(For Containerized Setup)*
- [JDK 17+](https://adoptium.net/) & [Maven 3.8+](https://maven.apache.org/) *(For Local Backend)*
- [Node.js 18+](https://nodejs.org/) & npm/yarn *(For Local Frontend)*
- [MongoDB 6.0+](https://www.mongodb.com/) *(For Local Database)*

---

### 🐳 Method 1: Containerized Setup (Recommended)

This is the fastest and easiest way to run the entire stack.

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd Project-Approval-System
   ```

2. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   # .env
   MONGO_URI=mongodb+srv://<db_username>:<db_password>@cluster.mongodb.net/project_approval_db
   ```
   *(Note: Ensure your MongoDB cluster allows connections from your current IP).*

3. **Build and start the containers:**
   ```bash
   docker-compose up --build
   ```

4. **Access the application:**
   - **Frontend UI:** `http://localhost:5173`
   - **Backend API:** `http://localhost:8080/api/v1`

---

### 💻 Method 2: Normal Local Setup

Follow this approach if you want to run services locally without Docker for active development.

#### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Update the environment properties in `src/main/resources/application.properties` (or `application-local.properties`):
   ```properties
   spring.data.mongodb.uri=mongodb://localhost:27017/project_approval_db
   jwt.secret=your_super_secret_high_entropy_key_for_local_dev_only
   jwt.expiration=86400000
   ```
3. Install dependencies and run the server:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

#### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the necessary node modules:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

---

## 📡 API Integration & Security Notes

- The React frontend centralizes API requests via the `apiService` module.
- Authentication relies on HTTP **Bearer Tokens**.
- Interceptors seamlessly manage session life by automating token refresh processes when 401 Unauthorized responses occur.
