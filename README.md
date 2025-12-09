# Health Tracking Dashboard

A comprehensive health and fitness tracking dashboard built with Next.js, TypeScript, and Tailwind CSS. This application helps users track their weight, nutrition, habits, fitness classes, journal entries, and achievements.

![Dashboard Preview](https://via.placeholder.com/1200x600/f5f5f0/6d28d9?text=Health+Tracking+Dashboard)

## ✨ Features

### 📊 Dashboard Overview
- Real-time health statistics and progress tracking
- Quick access to all features from a central dashboard
- Beautiful, modern UI inspired by the best design patterns

### ⚖️ Weight Tracking
- Log daily weight measurements
- Visual progress charts with historical data
- Track progress toward weight goals
- Calculate BMI and other health metrics

### 🍎 Nutrition Tracking
- Log meals with detailed macronutrient breakdown
- Track calories, protein, carbs, and fats
- Visual macro distribution charts
- Daily nutrition goals and progress

### 🎯 Habit Tracking
- Create custom daily and weekly habits
- Track habit streaks and completion rates
- Visual weekly progress calendars
- Gamification with streak counters

### 🏃 Class Pathways
- Structured fitness programs tailored to specific goals
- Progress tracking for each pathway
- Class recommendations based on fitness level
- Track completed classes and calories burned

### 📝 Journal
- Document your health journey
- Mood tracking with visual indicators
- Tag entries for easy searching
- Track journal streaks

### 🏆 Achievements & Badges
- Earn badges for reaching milestones
- Track progress toward locked achievements
- Categorized achievements (weight, nutrition, habits, classes, journal)
- Gamification to keep you motivated

### 📅 Calendar
- Schedule fitness classes and workouts
- Plan meals and nutrition
- View upcoming events
- Color-coded event types

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Memberstack account (for authentication)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Webflow-Dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your Memberstack public key:
   ```env
   NEXT_PUBLIC_MEMBERSTACK_PUBLIC_KEY=your_memberstack_public_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   NODE_ENV=development
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Authentication**: Memberstack
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
Webflow-Dashboard/
├── app/                      # Next.js app directory
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout with Memberstack provider
│   └── page.tsx             # Homepage
├── components/              # React components
│   ├── Dashboard.tsx        # Main dashboard layout
│   ├── Sidebar.tsx          # Navigation sidebar
│   ├── DashboardHeader.tsx  # Dashboard header
│   ├── DashboardOverview.tsx # Dashboard overview cards
│   ├── WeightTracking.tsx   # Weight tracking feature
│   ├── NutritionTracking.tsx # Nutrition tracking feature
│   ├── HabitTracking.tsx    # Habit tracking feature
│   ├── ClassPathways.tsx    # Fitness class pathways
│   ├── Journal.tsx          # Journal feature
│   ├── Achievements.tsx     # Badges and achievements
│   ├── CalendarWidget.tsx   # Calendar widget for sidebar
│   ├── CalendarView.tsx     # Full calendar view
│   └── MemberstackProvider.tsx # Memberstack authentication provider
├── lib/                     # Utility functions and services
│   └── memberstack.ts       # Memberstack integration
├── types/                   # TypeScript type definitions
│   └── index.ts             # All type definitions
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── next.config.js           # Next.js configuration
├── CLAUDE.md                # AI assistant guidelines
└── README.md                # This file
```

## 🎨 Design System

### Colors

- **Primary Purple**: `#6d28d9` - Main brand color
- **Secondary Teal**: `#14b8a6` - Accent color
- **Accent Orange**: `#f97316` - Highlight color
- **Background**: `#f5f5f0` - Warm neutral background
- **Cards**: `#ffffff` - Clean white cards

### Components

All components follow a consistent design pattern:
- Rounded corners (1.5rem)
- Subtle shadows and borders
- Smooth transitions and hover effects
- Responsive grid layouts
- Accessible color contrasts

## 🔐 Memberstack Integration

This application uses Memberstack for user authentication and member management.

### Setup Memberstack

1. Create a free account at [Memberstack.com](https://www.memberstack.com/)
2. Create a new site/app in Memberstack
3. Copy your public API key
4. Add the key to your `.env.local` file

### Using Memberstack

The app includes a `MemberstackProvider` component that wraps the entire application and provides authentication context.

```typescript
import { useMemberstack } from '@/components/MemberstackProvider'

function MyComponent() {
  const { user, loading, isAuthenticated } = useMemberstack()

  if (loading) return <div>Loading...</div>
  if (!isAuthenticated) return <div>Please log in</div>

  return <div>Welcome, {user.email}!</div>
}
```

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Code Quality

- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Configured with Next.js recommended rules
- **Prettier**: Code formatting (recommended to add)

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- ✅ Desktop (1920px+)
- ✅ Laptop (1366px+)
- ✅ Tablet (768px+)
- ⚠️ Mobile (375px+) - Sidebar becomes a hamburger menu

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- Google Cloud Platform
- Self-hosted with Node.js

## 🔮 Future Enhancements

Potential features to add:
- [ ] Dark mode support
- [ ] Export data to CSV/PDF
- [ ] Social sharing of achievements
- [ ] Mobile app (React Native)
- [ ] Integration with fitness trackers (Fitbit, Apple Health)
- [ ] Meal planning and recipes
- [ ] Progress photos gallery
- [ ] Community features and challenges
- [ ] AI-powered recommendations

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 💬 Support

For support, please:
- Open an issue on GitHub
- Check the [CLAUDE.md](./CLAUDE.md) file for development guidelines
- Review the Memberstack documentation for authentication issues

## 🙏 Acknowledgments

- Design inspiration from modern SaaS dashboards
- Icons by [Lucide](https://lucide.dev/)
- Charts by [Recharts](https://recharts.org/)
- Authentication by [Memberstack](https://www.memberstack.com/)

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
