
import React from 'react';

export const CheckCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const XCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export const PythonIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <title>Python</title>
    <path fill="#3776AB" d="M11.25 24C5.037 24 0 18.6 0 12S5.037 0 11.25 0h1.5C20.625 0 24 3.375 24 7.5v1.5C24 12.875 20.625 15 17.25 15h-4.5v3.75C12.75 21.963 12 24 11.25 24zM16.5 12V3.75c0-2.062-.844-3-3.375-3h-1.125c-4.125 0-7.5 2.813-7.5 6.75s3.375 6.75 7.5 6.75h4.5c2.063 0 3-1.313 3-3V12z"/>
    <path fill="#FFD43B" d="M12.75 0c-6.213 0-11.25 5.4-11.25 12s5.037 12 11.25 12h-1.5C3.375 24 0 20.625 0 16.5v-1.5C0 11.125 3.375 9 6.75 9h4.5V5.25C11.25 2.037 12 0 12.75 0zM7.5 12v8.25c0 2.062.844 3 3.375 3h1.125c4.125 0 7.5-2.813 7.5-6.75S16.125 9.75 12 9.75H7.5c-2.063 0-3 1.313-3 3V12z"/>
  </svg>
);
