# Madhav Excellence EdTech Website - Product Requirements Document

## Original Problem Statement
Create a modern, premium EdTech website for an online learning academy called **Madhav Excellence**. The platform provides academic learning, skill development, and value-based education for students across all grades (1-12) with support for multiple global curricula (IB, GCSE, CBSE, ICSE).

**Key Goal**: Convert visitors into demo class bookings through inspiring design and trust-building content.

## Project Architecture

### Frontend Stack
- **Framework**: React 19 with React Router
- **UI Library**: Shadcn UI components
- **Styling**: Tailwind CSS with custom color scheme
- **State Management**: React Hooks
- **Notifications**: Sonner (toast notifications)

### Backend Stack (To be implemented)
- **Framework**: FastAPI
- **Database**: MongoDB with Motor (async driver)
- **Authentication**: To be implemented

### Color Scheme
- **Primary**: Deep Navy Blue (#1e3a8a)
- **Secondary**: Orange (#f97316)
- **Accents**: Light Blue gradients
- **Background**: White with subtle blue/orange gradient accents

## User Personas

### Primary Users
1. **Parents (Age 35-50)**
   - Looking for quality online education for their children
   - Want personalized attention and proven results
   - Concerned about curriculum alignment and teacher quality

2. **Students (Grades 1-12)**
   - Need engaging learning experiences
   - Want to improve academic performance
   - Looking for specialized programs (Olympiads, classical dance, value-based learning)

## What's Been Implemented (Phase 1 - Frontend Mock)
**Date**: Current Session

### ✅ Completed Features

#### 1. Navigation & Layout
- Sticky navigation bar with smooth scrolling
- Mobile-responsive hamburger menu
- Logo integration with brand tagline
- Floating "Book Demo" CTA button

#### 2. Hero Section
- Engaging headline with value proposition
- Trust indicators (5000+ students, 98% success rate, 15+ countries)
- Dual CTA buttons (Book Demo + Explore Programs)
- Image carousel showcasing diverse students
- Floating achievement cards with animations

#### 3. About Section
- Mission and values clearly articulated
- Interactive stats cards (students taught, success rate, expert teachers, batch size)
- Comprehensive highlights with checkmarks
- Professional gradient backgrounds

#### 4. Programs Section
- 6 program cards with hover effects:
  - Academic Tutoring (all subjects, grades 1-12)
  - Olympiad Training
  - Global Curriculum Support (IB, GCSE, CBSE, ICSE)
  - Classical Dance Sessions
  - Value-Based Learning (Bhagavad Gita)
  - Fundamental Math Preparation
- High-quality contextual images
- Curricula support banner

#### 5. Why Choose Section
- 6 feature cards with icons:
  - Personalized Learning
  - Small Batch Size
  - Experienced Educators
  - Global Curriculum Expertise
  - Holistic Development
  - Concept Clarity Focus
- Gradient backgrounds with hover animations

#### 6. Student Success Stories (Testimonials)
- 3 testimonial cards with:
  - Parent/student images
  - 5-star ratings
  - Detailed success stories
  - Grade and curriculum information
- Quote icons and hover effects

#### 7. Demo Booking Form
- Comprehensive form fields:
  - Student Name, Grade, Curriculum (dropdown)
  - Subject of Interest (dropdown)
  - Parent/Guardian Name, Phone, Email
- Form validation (all fields required)
- Success toast notification on submission
- Professional blue gradient background
- Benefits checklist
- **Current Status**: Frontend-only (MOCKED - saves to browser console)

#### 8. FAQ Section
- Accordion-style questions (Shadcn Accordion component)
- 6 frequently asked questions covering:
  - Subjects taught
  - Grades and boards supported
  - Live vs recorded classes
  - Demo booking process
  - Batch sizes
  - Olympiad preparation
- Contact CTA with email and phone

#### 9. Footer
- Logo and brand description
- Quick links navigation
- Programs listing
- Contact information (email, phone, location)
- Social media links (Facebook, Instagram, LinkedIn, YouTube)
- Privacy policy, terms & conditions links
- Copyright notice

### 📁 Files Created
- `/app/frontend/src/mockData.js` - All mock data
- `/app/frontend/src/components/Navbar.jsx` - Navigation component
- `/app/frontend/src/components/Hero.jsx` - Hero section
- `/app/frontend/src/components/About.jsx` - About section
- `/app/frontend/src/components/Programs.jsx` - Programs showcase
- `/app/frontend/src/components/WhyChoose.jsx` - Features section
- `/app/frontend/src/components/Testimonials.jsx` - Success stories
- `/app/frontend/src/components/DemoBooking.jsx` - Demo form (MOCKED)
- `/app/frontend/src/components/FAQ.jsx` - FAQ accordion
- `/app/frontend/src/components/Footer.jsx` - Footer component
- `/app/frontend/src/components/Home.jsx` - Main page component
- `/app/frontend/src/App.js` - Updated routing
- `/app/frontend/src/App.css` - Custom animations and styles

### 🎨 Design Features Implemented
- Smooth scroll animations
- Hover effects on all interactive elements
- Floating animations for decorative elements
- Image carousels with transition effects
- Micro-interactions on buttons and cards
- Mobile-responsive grid layouts
- Professional color scheme (Navy + Orange)
- Generous whitespace and padding
- Professional typography hierarchy

### 🖼️ Images Integrated
- 3 hero section images (diverse students learning online)
- 4 program section images (math, science, lab, digital learning)
- 3 testimonial images (celebrating students)
- 3 specialized program images (classical dance, meditation, spiritual learning)

## Prioritized Backlog

### P0 - Critical (Next Phase)
1. **Backend Development**
   - Set up FastAPI endpoints for demo booking
   - MongoDB models for demo requests
   - Email notification system for new demo requests
   - Admin panel to view demo booking requests

2. **Form Integration**
   - Connect demo booking form to backend API
   - Implement proper form validation
   - Add email confirmations for parents
   - Store form submissions in database

### P1 - High Priority
1. **Analytics Integration**
   - Add Google Analytics tracking
   - Track form submission conversion rates
   - Monitor user engagement metrics

2. **SEO Optimization**
   - Meta tags for all pages
   - Open Graph tags for social sharing
   - Schema markup for educational organization
   - Sitemap generation

3. **Performance Optimization**
   - Image lazy loading
   - Code splitting
   - Performance monitoring

### P2 - Medium Priority
1. **Content Management**
   - Admin panel for testimonials
   - Update programs dynamically
   - Manage FAQ content

2. **Enhanced Features**
   - Blog section for educational content
   - Resource library (sample lessons, worksheets)
   - Teacher profiles page
   - Video testimonials

3. **Communication**
   - WhatsApp integration for instant contact
   - Live chat support
   - Automated follow-up emails

## API Contracts (To Be Implemented)

### Demo Booking Endpoint
```
POST /api/demo-bookings
Request Body:
{
  "studentName": "string",
  "grade": "string",
  "curriculum": "IB" | "GCSE" | "CBSE" | "ICSE" | "OTHER",
  "subject": "string",
  "parentName": "string",
  "phone": "string",
  "email": "string"
}

Response:
{
  "success": true,
  "message": "Demo booking request submitted successfully",
  "bookingId": "string",
  "timestamp": "ISO 8601 datetime"
}
```

### Get All Demo Bookings (Admin)
```
GET /api/demo-bookings
Headers: Authorization: Bearer <admin-token>

Response:
{
  "success": true,
  "bookings": [
    {
      "id": "string",
      "studentName": "string",
      "grade": "string",
      "curriculum": "string",
      "subject": "string",
      "parentName": "string",
      "phone": "string",
      "email": "string",
      "status": "pending" | "contacted" | "scheduled" | "completed",
      "createdAt": "ISO 8601 datetime"
    }
  ]
}
```

## Next Action Items

### Immediate (Before Next Finish)
1. ✅ Gather user requirements and preferences
2. ✅ Select high-quality images for all sections
3. ✅ Build complete frontend with mock data
4. ✅ Verify design quality through screenshots

### Next Phase (User to Confirm)
1. **Backend Implementation**
   - Create MongoDB models for demo bookings
   - Build POST endpoint for form submissions
   - Add GET endpoint for admin to view bookings
   - Implement email notifications

2. **Testing**
   - End-to-end testing of demo booking flow
   - Mobile responsiveness testing
   - Cross-browser compatibility testing
   - Performance testing

3. **Deployment Preparation**
   - Environment variable configuration
   - Production build optimization
   - Domain and hosting setup

## Technical Notes

### Mock Data Location
All mock data is centralized in `/app/frontend/src/mockData.js` for easy backend integration.

### Form Submission (Current)
- Demo booking form currently saves to browser console
- Shows success toast notification
- Resets form after submission
- **MOCKED** - No backend integration yet

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Success Metrics

### Conversion Goals
- Demo booking form submission rate > 15%
- Average time on site > 3 minutes
- Bounce rate < 40%

### User Experience Goals
- Page load time < 2 seconds
- Mobile-friendly score > 95
- Accessibility score > 90

---

**Last Updated**: Current Session
**Status**: Phase 1 Complete (Frontend Mock)
**Next Milestone**: Backend Development & Integration

---

## Updates - Session 2 (Current)

### Changes Implemented:

1. **Logo Styling** ✅
   - Updated logo to circular format with white background
   - Added double blue border (4px outer + 2px inner)
   - Applied to both Navbar and Footer

2. **Contact Information Updates** ✅
   - Updated phone numbers:
     - +91 92755 45964
     - +91 86074 48088
   - Updated email: geeksokgeeks@gmail.com
   - Applied across Footer, FAQ, and all components

3. **Batch Size Updates** ✅
   - Changed from 6-8 students to 4-5 students
   - Updated in About section, FAQ, and Why Choose section
   - Added "One-to-One Tutoring" as first feature option

4. **Backend Demo Booking Integration** ✅
   - Created POST /api/demo-bookings endpoint
   - MongoDB integration for storing bookings
   - Email notification system (Gmail SMTP)
   - Professional HTML email template
   - Sends to: geeksokgeeks@gmail.com

5. **Admin Dashboard** ✅ NEW
   - URL: `/admin`
   - Real-time dashboard showing all demo bookings
   - Features:
     - Statistics cards (Total, Pending, Contacted, Scheduled)
     - Interactive table with all booking details
     - Clickable phone numbers and emails
     - Refresh button for latest data
     - Status tracking (pending/contacted/scheduled/completed)
     - Formatted timestamps
   - No authentication required (can be added later)

### Files Updated:
- `/app/frontend/src/components/Navbar.jsx` - Logo styling
- `/app/frontend/src/components/Footer.jsx` - Logo + contact info
- `/app/frontend/src/components/FAQ.jsx` - Contact info + batch size
- `/app/frontend/src/components/About.jsx` - Batch size stat
- `/app/frontend/src/components/WhyChoose.jsx` - One-to-one tutoring
- `/app/frontend/src/components/DemoBooking.jsx` - Backend integration
- `/app/frontend/src/mockData.js` - Batch size + features
- `/app/backend/server.py` - Demo booking API + email system
- `/app/backend/.env` - Gmail credentials placeholders

### Files Created:
- `/app/frontend/src/components/AdminDashboard.jsx` - Admin panel
- `/app/HOW_TO_GET_DEMO_BOOKINGS.md` - Complete guide
- `/app/GMAIL_SETUP_INSTRUCTIONS.md` - Gmail setup steps
- `/app/backend/GMAIL_SETUP_GUIDE.md` - Technical guide

### Email Notification Status:
⚠️ **PENDING USER ACTION**: Gmail App Password setup required
- Backend configured to send emails to geeksokgeeks@gmail.com
- Instructions provided in multiple guide files
- Will work once GMAIL_APP_PASSWORD is set in .env

### How to Get Demo Bookings:

**Option 1: Admin Dashboard (Ready Now!)** ✅
- Visit: `https://madhav-excellence.preview.emergentagent.com/admin`
- View all bookings in real-time
- Click to call/email parents directly

**Option 2: Email Notifications (Setup Required)**
- Follow instructions in `/app/HOW_TO_GET_DEMO_BOOKINGS.md`
- Requires Gmail App Password (5 min setup)
- Receive instant HTML email notifications

### Testing Completed:
✅ Logo displays correctly with circular styling
✅ Contact numbers updated everywhere
✅ Batch size shows 4-5 students
✅ Demo form submits to backend successfully
✅ Data saves to MongoDB
✅ Admin dashboard displays all bookings
✅ Phone/email links work correctly
✅ Form validation working
✅ Success notifications display

### Known Limitations:
- Email notifications require Gmail App Password setup (user action needed)
- Admin dashboard has no authentication (publicly accessible at /admin)
- Email sending is non-blocking (won't fail if credentials missing)

### Next Priority Items:
1. User to set up Gmail App Password for email notifications
2. Consider adding basic auth for /admin page
3. Add ability to update booking status from admin panel
4. Export bookings to CSV feature
5. WhatsApp integration for instant parent contact

