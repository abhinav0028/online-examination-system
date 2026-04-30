# 📋 Project Todo List: Online Examination System

This is the sequential, atomic, and dependency-free todo list for the Online Examination System based on the provided PRD, Design, and Tech Stack documents.

## Phase 1: Project Setup & Initialization
- [ ] 1.1 Initialize Git repository.
- [ ] 1.2 Initialize Node.js backend project (`npm init -y`).
- [ ] 1.3 Install backend core dependencies (`express`, `mongoose`, `dotenv`, `cors`, `helmet`).
- [ ] 1.4 Setup basic Express server file (`server.js`) with error handling middleware.
- [ ] 1.5 Create React frontend application.
- [ ] 1.6 Install frontend dependencies (`react-router-dom`, `axios`, `tailwindcss`, `lucide-react`).
- [ ] 1.7 Configure Tailwind CSS in the React project.

## Phase 2: Database & Models (MongoDB)
- [ ] 2.1 Establish MongoDB connection using Mongoose in backend.
- [ ] 2.2 Create User model (`name`, `email`, `password`, `role`).
- [ ] 2.3 Create Question model (`questionText`, `options`, `correctAnswer`).
- [ ] 2.4 Create Test model (`title`, `duration`, `questions` array).
- [ ] 2.5 Create Result model (`userId`, `testId`, `answers`, `score`).

## Phase 3: Backend Authentication APIs
- [ ] 3.1 Install authentication dependencies (`bcrypt`, `jsonwebtoken`).
- [ ] 3.2 Implement User Registration API (with password hashing).
- [ ] 3.3 Implement User Login API (with JWT generation).
- [ ] 3.4 Create JWT verification middleware for protected routes.
- [ ] 3.5 Create Role-based access middleware (Admin validation).

## Phase 4: Backend Exam APIs
- [ ] 4.1 Implement Admin API: Create a new Test.
- [ ] 4.2 Implement Admin API: Add/Edit/Delete Questions for a Test.
- [ ] 4.3 Implement Admin API: Fetch all Tests.
- [ ] 4.4 Implement Admin API: Edit/Delete Tests.
- [ ] 4.5 Implement Student API: Fetch available Tests.
- [ ] 4.6 Implement Student API: Fetch single Test details (excluding correct answers).
- [ ] 4.7 Implement Student API: Submit Test (evaluate score, store Result).
- [ ] 4.8 Implement API: Fetch Results for Student.
- [ ] 4.9 Implement API: Fetch all Results for Admin.

## Phase 5: Frontend UI Foundation & Routing
- [ ] 5.1 Define CSS design tokens (variables in `index.css` for 60-30-10 color rule).
- [ ] 5.2 Create reusable typography classes.
- [ ] 5.3 Create reusable UI components (Primary Button, Outline Button, Card, Input).
- [ ] 5.4 Setup React Router with Public, Protected (Student), and Admin routes.
- [ ] 5.5 Implement Authentication State Management (Context API).

## Phase 6: Frontend Authentication Pages
- [ ] 6.1 Build User Registration page UI.
- [ ] 6.2 Integrate Registration API with form validation.
- [ ] 6.3 Build User Login page UI.
- [ ] 6.4 Integrate Login API and save JWT to local storage.

## Phase 7: Admin Interface (React)
- [ ] 7.1 Build Admin Dashboard layout with sidebar/header.
- [ ] 7.2 Build UI: List existing Tests (Card-based layout).
- [ ] 7.3 Build UI: Create a new Test (Title, Duration form).
- [ ] 7.4 Build UI: Add/Edit Questions interface for a specific Test.
- [ ] 7.5 Build UI: View Student Results dashboard.

## Phase 8: Student Interface & Exam Flow (React)
- [ ] 8.1 Build Student Dashboard (list available Tests).
- [ ] 8.2 Build Exam pre-start page (Instructions & "Start" button).
- [ ] 8.3 Build Exam Interface layout (Top Timer, Left Navigation, Center Content).
- [ ] 8.4 Implement Exam Timer logic (Countdown, Color changes, Auto-submit on expire).
- [ ] 8.5 Implement Question rendering and Navigation (Next, Previous buttons).
- [ ] 8.6 Implement Anti-cheating measures (Tab switch warning detection).
- [ ] 8.7 Implement Exam submission API integration (manual and auto-submit).
- [ ] 8.8 Build Result Page UI (Score display, Pass/Fail visual feedback, Breakdown).

## Phase 9: Integration, Testing & Polish
- [ ] 9.1 E2E Test: Full Student flow (Register -> Take Exam -> View Result).
- [ ] 9.2 E2E Test: Full Admin flow (Create Exam -> Monitor -> View Results).
- [ ] 9.3 Perform UI responsiveness testing (Desktop and Tablet sizes).
- [ ] 9.4 Accessibility Check (Keyboard navigation, Contrast, Minimum font size).
- [ ] 9.5 Fix bugs, refine whitespace, and ensure distraction-free UI.
