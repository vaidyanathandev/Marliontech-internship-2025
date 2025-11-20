# Marlion Winter Internship 2025 Platform

An AI-powered student registration, onboarding, learning, and progress tracking system for Marlion Technologies Winter Internship 2025.

## Theme

**Building Assistive Technologies and IEP for Neurodiverse Children**

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + Custom Components
- **State Management**: Zustand
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Storage**: Firebase Storage
- **Monorepo**: Turborepo

## Project Structure

```
marlion-internship-2025/
├── apps/
│   ├── student/          # Student-facing PWA
│   └── admin/            # Admin dashboard
├── packages/
│   ├── ui/               # Shared UI components
│   ├── types/            # Shared TypeScript types
│   ├── config/           # Shared configuration
│   └── firebase/         # Firebase integration layer
├── turbo.json            # Turborepo configuration
└── package.json          # Root package.json
```

## Features

### Student App

1. **Home Page**
   - Hero section with CTA
   - Countdown timer to registration deadline
   - CEO message video
   - Internship theme introduction
   - 4 streams with collapsible video explanations
   - AI-powered FAQ chat
   - Contact information and office location

2. **Registration**
   - Google Sign-in
   - Email/OTP authentication
   - Mobile/OTP authentication
   - Student profile form

3. **AI Interview**
   - Voice-first interaction with text fallback
   - Progress meter
   - AI-generated assessment summary
   - Technical and psychological evaluation

4. **Offer Letter**
   - Rules and best practices
   - Agreement checkbox
   - PDF offer letter download

5. **Main Dashboard**
   - Overview with progress metrics
   - Bootcamp modules (Udemy-style with AI chat)
   - Project problem statement
   - Kanban project tracker
   - Daily progress journal
   - Help section with AI support

6. **Certificate**
   - QR-verifiable PDF certificate
   - AI journey summary
   - Feedback submission

### Admin App

1. **Dashboard Overview**
   - Registration statistics
   - Stream distribution
   - Recent activity
   - Pending actions

2. **Student Management**
   - Student list with filters
   - Semantic search
   - Activity logs
   - Performance metrics

3. **Course CMS**
   - Course creation and editing
   - Module management
   - Video upload
   - AI summary generation

4. **Student Selection**
   - AI assessment review
   - Select/reject decisions
   - Email notifications

5. **Project Management**
   - Project creation
   - Student assignment
   - Proposal review

6. **Progress Tracking**
   - Daily log review
   - Milestone approval
   - Personal messages

7. **Announcements**
   - Create announcements
   - Target specific audiences
   - Priority levels

8. **Feedback Analysis**
   - Semantic search
   - Sentiment analysis
   - Rating statistics

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/vaidyanathandev/Marliontech-internship-2025.git
   cd Marliontech-internship-2025
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   # Copy the example env file
   cp apps/student/.env.example apps/student/.env.local

   # Add your Firebase configuration
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

   - Student App: http://localhost:3000
   - Admin App: http://localhost:3001

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Firebase Setup

1. Create a new Firebase project
2. Enable Authentication (Google, Email/Password, Phone)
3. Enable Firestore Database
4. Enable Storage
5. Copy your Firebase config to the environment variables

## Key Dates

- **Registration Deadline**: November 30, 2025
- **Internship Start**: December 2, 2025
- **Duration**: 2-12 weeks (student's choice)
- **Office Hours**: 10 AM - 5 PM (Mon-Sat)

## Contact

- **Email**: social@marliontech.com
- **Phone**: +91 9486734438
- **Address**: A-34, Kumarasamy Street, Thirunagar 7th Stop, Madurai 625006
- **Website**: https://www.marliontech.com/

## License

This project is proprietary to Marlion Technologies.
