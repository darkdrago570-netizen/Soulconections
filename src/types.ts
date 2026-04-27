/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Meetup {
  id: string;
  title: string;
  location: string;
  dateTime: string;
  description: string;
  creatorId: string;
  attendeesCount: number;
  category: 'social' | 'coffee' | 'tech' | 'party';
}

export interface UserProfile {
  id: string;
  name: string;
  bio: string;
  age: number;
  interests: string[];
  avatarUrl: string;
  location?: {
    latitude: number;
    longitude: number;
    timestamp: number;
  };
  preferences: {
    ageRange: [number, number];
    interests: string[];
    preferredGenders?: string[];
    preferredOrientations?: string[];
  };
  status: 'available' | 'busy' | 'invisible';
  socialLinks?: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
  gender?: string;
  sexualOrientation?: string;
}

export interface DiscoveryNotification {
  id: string;
  type: 'nearby' | 'request' | 'availability' | 'permission';
  title: string;
  message: string;
  userId?: string;
  avatarUrl?: string;
  timestamp: number;
  onAccept?: () => void;
  onDecline?: () => void;
  onShareSocials?: () => void;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  isAnonymous?: boolean;
}

export interface ChatRoom {
  id: string;
  participants: string[];
  lastMessage?: string;
  updatedAt: number;
}
