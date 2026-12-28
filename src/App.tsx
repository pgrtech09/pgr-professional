
import { useEffect, useState } from 'react';
import './App.css';
import WebsiteDevelopment from './WebsiteDevelopment';

type ServiceIconName =
  | 'globe'
  | 'code'
  | 'layout'
  | 'building'
  | 'calendar'
  | 'shopping'
  | 'automation';

type ProjectVisualName = 'workspace' | 'attendance' | 'business';

const logoUrl =
  'https://raw.githubusercontent.com/pgrtech09/pgr-professional/main/public/pgr-logo.webp';

const services: {
  icon: ServiceIconName;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    icon: 'globe',
    title: 'Business Websites',
    description:
      'Professional and responsive websites that establish your online presence and help customers connect with your business.',
    tags: ['React', 'Responsive', 'SEO'],
  },
  {
    icon: 'code',
    title: 'React Web Applications',
    description:
      'Modern web applications with interactive dashboards, authentication and database integration.',
    tags: ['React', 'JavaScript', 'Supabase'],
  },
  {
