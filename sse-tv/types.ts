
import React from 'react';

export interface ShowThumbnail {
  id: string;
  link: string;
  title?: string;
}

export interface FAQItem {
  question: string;
  // Use React.ReactNode to cover both string and JSX elements
  answer: React.ReactNode;
}

export interface UpcomingShow {
  title: string;
  description: string;
  date: string;
  link: string;
  teaserLink: string;
  thumbnailId: string;
}