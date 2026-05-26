# LearnX Dashboard

A premium learning analytics dashboard built with Next.js, Tailwind CSS, Framer Motion, Recharts, and Supabase.

Designed with a cinematic dark SaaS aesthetic inspired by Linear, Vercel, Arc Browser, and Stripe.

---

## Features

- Premium dark SaaS UI
- Bento-style dashboard layout
- Responsive mobile sidebar drawer
- Dynamic course cards from Supabase
- Analytics chart visualization
- Framer Motion animations
- Loading skeletons
- Error & empty states
- TypeScript architecture
- Responsive design
- Accessibility-focused interactions

---

## Tech Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Recharts

### Backend / Database
- Supabase

---

## Design System

### Primary Background
```css
#0A0A0F
```

### Surface Colors
```css
#111827
#161B26
#1A2233
```

### Accent Colors
```css
#4F8CFF
#22D3EE
#8B5CF6
```

---

## Project Structure

```bash
app/
components/
  dashboard/
  layout/
  sidebar/
lib/
types/
public/
```

---

## Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

---

## Environment Variables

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

## Database Schema

### courses

| Column | Type |
|---|---|
| id | int8 |
| title | text |
| progress | int8 |
| icon_name | text |

---

## Responsive Features

- Mobile sidebar drawer
- Adaptive Bento layout
- Responsive charts
- Flexible card grid system

---

## Accessibility Features

- Keyboard navigation
- Focus-visible states
- Motion-aware interactions
- Semantic UI structure

---

## Future Improvements

- Authentication
- Real analytics data
- Course detail pages
- User profiles
- Theme switching
- Notifications system

---

## Author

Soumya Joshi

---