
import { NavItem, Program, Trainer, Plan, GalleryItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/home' },
  { label: 'About', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Trainers', path: '/trainers' },
  { label: 'Membership', path: '/membership' },
  { label: 'Contact', path: '/contact' },
];

export const PROGRAMS: Program[] = [
  {
    id: '1',
    title: 'Strength Training',
    description: 'Build muscle and increase power with guided workouts using elite equipment.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-dumbbell',
    intensity: 'High',
    targetAudience: 'Individuals looking to gain mass and functional strength.',
    benefits: [
      'Increased metabolic rate',
      'Enhanced bone density',
      'Improved functional movement',
      'Hypertrophy focused planning'
    ]
  },
  {
    id: '2',
    title: 'Weight Loss Program',
    description: 'Fat loss plans with cardio + personalized diet guidance for sustainable results.',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-fire',
    intensity: 'Extreme',
    targetAudience: 'Those aiming for significant body fat reduction and conditioning.',
    benefits: [
      'Optimized caloric deficit coaching',
      'High-Intensity Interval Training (HIIT)',
      'Nutrition tracking support',
      'Improved cardiovascular health'
    ]
  },
  {
    id: '3',
    title: 'Personal Training',
    description: 'One-on-one customized fitness coaching tailored to your specific body goals.',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-user-ninja',
    intensity: 'Moderate',
    targetAudience: 'Anyone needing direct accountability and expert guidance.',
    benefits: [
      'Zero guesswork workouts',
      'Form correction and weightlifting precision',
      'Flexible scheduling',
      'Motivation and accountability'
    ]
  },
  {
    id: '4',
    title: 'Yoga & Flexibility',
    description: 'Improve mobility, posture, and mental health in our serene yoga sessions.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-leaf',
    intensity: 'Low',
    targetAudience: 'People seeking stress relief and better body mobility.',
    benefits: [
      'Stress and anxiety reduction',
      'Enhanced core stability',
      'Improved posture and balance',
      'Deep muscle stretching'
    ]
  },
  {
    id: '5',
    title: 'Beginner Fitness',
    description: 'Perfect for first-time gym members looking to start their fitness journey safely.',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800',
    icon: 'fa-child',
    intensity: 'Moderate',
    targetAudience: 'Newcomers who want to learn gym basics without feeling overwhelmed.',
    benefits: [
      'Foundational movement learning',
      'Gym equipment orientation',
      'Confidence building',
      'Sustainable habit formation'
    ]
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: '1',
    name: 'Ram Thapa',
    role: 'Head Strength Architect',
    experience: '5+ years experience',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=800',
    specialization: 'Advanced Powerlifting & Bio-Mechanics',
    bio: 'Ram is a national powerlifting champion in Nepal. He specializes in heavy compounds and helps athletes break through strength plateaus with precision programming.',
    availability: 'Available'
  },
  {
    id: '2',
    name: 'Sita Gurung',
    role: 'Wellness & Mobility Lead',
    experience: 'Certified Instructor',
    image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?auto=format&fit=crop&q=80&w=800',
    specialization: 'Holistic Yoga & Corrective Exercise',
    bio: 'Sita focuses on holistic wellness, combining ancient yoga techniques with modern mobility science to help members achieve both mental clarity and physical flexibility.',
    availability: 'Booked'
  },
  {
    id: '3',
    name: 'Arjun KC',
    role: 'Transformation Strategist',
    experience: 'Transformation Specialist',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800',
    specialization: 'Rapid Fat Loss & Athletic Conditioning',
    bio: 'Arjun is known for his high-energy transformation programs. He has helped hundreds of clients achieve significant weight loss through intense HIIT sessions and habit coaching.',
    availability: 'On Leave'
  },
];

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    price: '2,500',
    features: ['Gym access', 'Standard equipment', 'Locker room access', 'Open 5 AM - 9 PM'],
  },
  {
    id: 'standard',
    name: 'Standard Plan',
    price: '4,000',
    isPopular: true,
    features: ['Gym + Cardio', 'Trainer guidance', 'Standard equipment', 'Workout tracking', 'Sauna access'],
  },
  {
    id: 'virtual',
    name: 'Virtual Pro',
    price: '3,500',
    features: ['Video Consultant (2/mo)', 'Digital Workout Library', 'Custom Meal Plans', 'AI Coach Premium Access'],
  },
  {
    id: 'premium',
    name: 'Premium Plan',
    price: '6,500',
    features: ['Personal training (2 sessions/wk)', 'Diet consultation', 'Priority support', 'Free merchandise', 'Recovery sessions'],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: '1', url: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=800', category: 'Interior' },
  { id: '2', url: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800', category: 'Training' },
  { id: '3', url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&q=80&w=800', category: 'Equipment' },
  { id: '4', url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800', category: 'Interior' },
  { id: '5', url: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&q=80&w=800', category: 'Training' },
  { id: '6', url: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&q=80&w=800', category: 'Equipment' },
];
