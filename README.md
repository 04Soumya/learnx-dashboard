# LearnX Dashboard

A premium fullstack learning analytics dashboard built with Next.js, TypeScript, Tailwind CSS, Framer Motion, Recharts, and Supabase.

Designed with a cinematic dark SaaS aesthetic inspired by Linear, Vercel, Arc Browser, Stripe, and modern productivity platforms.

---

# Live Demo

Live App: https://learnx-dashboard.vercel.app

GitHub Repository: https://github.com/04Soumya/learnx-dashboard

---

# Features

## UI / UX
- Premium dark SaaS aesthetic
- Bento-style modular dashboard layout
- Layered depth-based surfaces
- Ambient cinematic lighting system
- Smooth microinteractions
- Responsive layout system
- Subtle hover animations
- Premium typography hierarchy

---

## Dashboard Features
- Dynamic course cards
- Animated progress indicators
- Analytics visualization
- Learning activity insights
- Responsive sidebar navigation
- Mobile sidebar drawer
- Tablet adaptive sidebar collapse
- Loading skeleton states
- Error states
- Empty states

---

## Technical Features
- Server-side Supabase fetching
- TypeScript architecture
- Component-based structure
- Framer Motion animations
- Responsive chart system
- Accessibility-focused interactions
- Production-ready deployment
- Environment variable architecture

---

# Tech Stack

## Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React

---

## Backend / Database
- Supabase

---

## Deployment
- Vercel
- GitHub

---

# Design System

## Primary Background
```css
#0A0A0F
```

## Surface Colors
```css
#111827
#161B26
#1A2233
```

## Accent Colors
```css
#4F8CFF
#22D3EE
#8B5CF6
```

---

# Responsive Features

## Desktop
- Full Bento dashboard
- Expanded sidebar
- Multi-column layout

## Tablet
- Collapsed icon sidebar
- Adaptive card grid
- Responsive spacing system

## Mobile
- Hamburger navigation
- Slide-out drawer
- Single-column stacking
- Responsive charts

---

# Animation System

Built using Framer Motion with:
- Spring physics
- layoutId active navigation animation
- Smooth hover transitions
- Opacity transitions
- Subtle cinematic interactions

---

# Project Structure

```bash
app/
  layout.tsx
  page.tsx
  loading.tsx
  globals.css

components/
  dashboard/
    HeroCard.tsx
    CourseCard.tsx
    ActivityCard.tsx
    AnalyticsChart.tsx

  layout/
    Topbar.tsx

  sidebar/
    Sidebar.tsx

lib/
  supabase.ts

types/
  course.ts

public/
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/04Soumya/learnx-dashboard.git
```

---

## Install Dependencies

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

---

# Environment Variables

Create:

```bash
.env.local
```

Add:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

# Supabase Database Schema

## courses

| Column | Type |
|---|---|
| id | int8 |
| title | text |
| progress | int8 |
| icon_name | text |

---

# Accessibility Features

- Keyboard navigation
- Focus-visible states
- Semantic UI structure
- Motion-aware interactions
- Accessible navigation controls

---

# Performance & Optimization

- Optimized Next.js production build
- Responsive image/layout handling
- Modular component architecture
- Efficient client-side animations
- Production deployment optimized

---

# Future Improvements

- Authentication system
- User profiles
- Course detail pages
- Real analytics integration
- Theme switching
- Notifications system
- AI recommendations
- Team collaboration
- Progress persistence

---

# Author

Soumya Joshi

---

# License

This project is for educational and portfolio purposes.
