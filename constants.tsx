
import React from 'react';

export const COLORS = {
  emerald: '#10b981',
  blue: '#3b82f6',
  indigo: '#6366f1',
  rose: '#f43f5e',
  amber: '#f59e0b',
  violet: '#8b5cf6',
};

export const HABIT_ICONS = {
  Water: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
  ),
  Yoga: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 18a4.6 4.4 0 0 1 0-9h10a4.6 4.4 0 0 1 0 9"/><path d="M7 9l4-5 4 5"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  Read: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  ),
  Meditate: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="m2 2 5 5"/><path d="m8.5 8.5 1 1"/></svg>
  ),
  Walk: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 20-4-4 1.1-4.4a.4.4 0 0 1 .8-.1l1.1 4.5 4 1"/><path d="M8 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z"/><path d="M7.5 14.5a.4.4 0 0 1 0-.8L10 13l2.4 2.3a.4.4 0 0 1 0 .6L10 18.5l-2.5-4Z"/><path d="m14 4-3.9 4.6a.4.4 0 0 1-.6 0L6 4"/></svg>
  ),
  Code: (props: any) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  ),
};

export const INITIAL_HABITS: any[] = [
  { id: '1', name: 'Drink Water', icon: 'Water', color: COLORS.blue, goal: '2L Daily', createdAt: Date.now(), logs: {} },
  { id: '2', name: 'Morning Yoga', icon: 'Yoga', color: COLORS.violet, goal: '15 mins', createdAt: Date.now(), logs: {} },
  { id: '3', name: 'Deep Work', icon: 'Code', color: COLORS.emerald, goal: '90 mins', createdAt: Date.now(), logs: {} },
];
