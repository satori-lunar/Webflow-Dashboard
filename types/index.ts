// User and Authentication Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  memberStackId?: string;
  joinDate: Date;
}

// Weight Tracking Types
export interface WeightEntry {
  id: string;
  userId: string;
  weight: number;
  unit: 'kg' | 'lbs';
  date: Date;
  notes?: string;
}

// Journal Types
export interface JournalEntry {
  id: string;
  userId: string;
  title: string;
  content: string;
  mood?: 'great' | 'good' | 'okay' | 'bad' | 'terrible';
  date: Date;
  tags?: string[];
}

// Badge and Achievement Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'weight' | 'nutrition' | 'habits' | 'classes' | 'journal';
  requirement: string;
  unlockedAt?: Date;
}

export interface Achievement {
  id: string;
  userId: string;
  badgeId: string;
  unlockedAt: Date;
  progress: number;
  target: number;
}

// Calendar Types
export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  description?: string;
  startTime: Date;
  endTime: Date;
  type: 'class' | 'meal' | 'workout' | 'other';
  color?: string;
}

// Nutrition Tracking Types
export interface Meal {
  id: string;
  userId: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  date: Date;
  notes?: string;
}

export interface NutritionGoals {
  userId: string;
  dailyCalories: number;
  dailyProtein: number;
  dailyCarbs: number;
  dailyFats: number;
}

// Habit Tracking Types
export interface Habit {
  id: string;
  userId: string;
  name: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'custom';
  targetDays?: number[];
  color?: string;
  icon?: string;
  createdAt: Date;
}

export interface HabitLog {
  id: string;
  habitId: string;
  userId: string;
  completed: boolean;
  date: Date;
  notes?: string;
}

// Class Pathway Types
export interface ClassType {
  id: string;
  name: string;
  description: string;
  category: 'cardio' | 'strength' | 'flexibility' | 'mindfulness' | 'sports';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  duration: number;
  caloriesBurned: number;
  equipment?: string[];
}

export interface Pathway {
  id: string;
  name: string;
  description: string;
  goal: string;
  classes: string[];
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface UserPathway {
  id: string;
  userId: string;
  pathwayId: string;
  startedAt: Date;
  currentWeek: number;
  completedClasses: string[];
  progress: number;
}

// Dashboard Statistics Types
export interface DashboardStats {
  weightProgress: number;
  currentStreak: number;
  completedClasses: number;
  caloriesTracked: number;
  habitsCompleted: number;
  journalEntries: number;
  badgesEarned: number;
}
