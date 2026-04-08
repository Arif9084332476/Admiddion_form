export type UserRole = 'user' | 'admin';

export interface AppUser {
  uid: string;
  email: string;
  role: UserRole;
}

export interface Category {
  id?: string;
  name: string;
  icon: string;
}

export interface Question {
  id?: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  createdAt?: Date;
}
