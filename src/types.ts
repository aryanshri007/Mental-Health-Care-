export type UserRole = 'student' | 'counselor';

export interface VerifiedAnswer {
  counselorName: string;
  counselorTitle: string;
  counselorAvatar: string;
  isVerified: boolean;
  content: string;
  timeAgo: string;
}

export interface Reply {
  id: string;
  authorName: string;
  authorRole: 'student' | 'counselor' | 'peer';
  isAnonymous?: boolean;
  timeAgo: string;
  content: string;
  likes: number;
  isLiked?: boolean;
}

export interface Question {
  id: string;
  author: {
    name: string;
    isAnonymous: boolean;
    university?: string;
    avatar?: string;
    studentIdMasked?: string;
  };
  timeAgo: string;
  tags: string[];
  title: string;
  content: string;
  likes: number;
  isLiked?: boolean;
  isSaved?: boolean;
  repliesCount: number;
  views: number;
  replies?: Reply[];
  verifiedAnswer?: VerifiedAnswer;
  isPendingForCounselor?: boolean;
}

export interface Counselor {
  id: string;
  name: string;
  title: string;
  experience: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  consultsCount: number;
  avatar: string;
  bio: string;
  availableSlots: string[];
  price: string;
}

export interface Consultation {
  id: string;
  time: string;
  duration: string;
  studentName: string;
  studentDetails: string;
  isAnonymous: boolean;
  studentId?: string;
  type: 'video' | 'chat';
  status: 'upcoming' | 'in_progress' | 'completed';
  date: string;
  notes?: string;
}

export interface Resource {
  id: string;
  title: string;
  category: string;
  readTime: string;
  description: string;
  tags: string[];
  author: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  number: string;
  description: string;
  available: string;
  category: 'national' | 'campus' | 'specialized';
}
