/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimeSlot {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  isBooked: boolean;
}

export interface Appointment {
  id: string;
  slotId: string;
  date: string;
  time: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  serviceType: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string; // youtube embedded or similar placeholder
  description: string;
}

export interface Course {
  id: string;
  title?: string;
  name: string;
  description: string;
  price: number;
  coverImage: string;
  category: string;
  lessons: Lesson[];
}

export interface Giveaway {
  id: string;
  title?: string;
  name: string;
  prize: string;
  description: string;
  endDate: string; // YYYY-MM-DD
  winnerId: string | null;
  winnerName: string | null;
  status: 'active' | 'drawn';
}

export interface GiveawayParticipant {
  id: string;
  giveawayId: string;
  name: string;
  phone: string;
  email: string;
  instagram: string;
  joinedAt: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: string; // in minutes
  description: string;
  image: string;
}

export interface SiteBranding {
  studioName: string;
  studioSubtitle: string;
  designerName: string;
  biography: string;
  shortBioIntro: string;
  whatsappNumber: string;
  instagramHandle: string;
  profilePhoto: string;
  heroImage: string;
  aboutImage: string;
  primaryColor: string;
  secondaryColor: string;
  darkBgColor: string;
  adminPin?: string;
  adminEmail?: string;
  recoveryCode?: string;
}

export interface ClientReview {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  createdAt: string;
  status: 'approved' | 'pending';
}

