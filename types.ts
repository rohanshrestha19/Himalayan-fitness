
export interface NavItem {
  label: string;
  path: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  benefits?: string[];
  targetAudience?: string;
  intensity?: 'Low' | 'Moderate' | 'High' | 'Extreme';
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  experience: string;
  image: string;
  specialization: string; // New field added/confirmed
  bio: string;
  availability: 'Available' | 'Booked' | 'On Leave';
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface SubTask {
  id: string;
  text: string;
  completed: boolean;
}

export interface FitnessTask {
  id: string;
  title: string;
  category: 'Workout' | 'Nutrition' | 'Recovery';
  priority: 'Low' | 'Medium' | 'High'; // Priority field added/confirmed
  dueDate: string;
  completed: boolean;
  trainerName?: string;
  notes?: string;
  scheduledTime?: string;
  subtasks?: SubTask[];
  macros?: {
    p: number;
    c: number;
    f: number;
  };
}

export interface Member {
  id: string;
  studentId: string;
  name: string;
  email: string;
  assignedTrainer: string;
  planType: string;
  status: 'Active' | 'Pending' | 'Expired';
  joinDate: string;
  customPlan: FitnessTask[];
}

export interface PersonalRecord {
  id: string;
  exercise: string;
  value: string;
  date: string;
}

export interface MacroProgress {
  protein: { current: number; target: number };
  carbs: { current: number; target: number };
  fats: { current: number; target: number };
}
