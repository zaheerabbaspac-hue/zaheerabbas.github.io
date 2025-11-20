import React from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string; // Changed to string to store icon name/SVG path in JSON
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export interface ContactMessage {
  id: string;
  date: string;
  name: string;
  email: string;
  service: string;
  message: string;
}

export interface SiteContent {
  hero: {
    headline: string;
    subHeadline: string;
    tagline: string;
  };
  about: {
    bio: string;
    skills: string[];
    role: string;
    experienceYears: string; // e.g. "2023 – Present"
    accomplishments: { label: string; value: string }[];
    profileImage: string;
  };
  projects: Project[];
  services: Service[];
  testimonials: Testimonial[];
  messages: ContactMessage[];
  settings: {
    email: string;
    location: string;
    cvUrl: string;
    socials: {
      linkedin: string;
      instagram: string;
      whatsapp: string;
    };
  };
}