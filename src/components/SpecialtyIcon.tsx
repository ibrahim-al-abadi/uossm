import React from 'react';

interface SpecialtyIconProps {
  name: string;
  className?: string;
}

export default function SpecialtyIcon({ name, className = "w-8 h-8" }: SpecialtyIconProps) {
  const color = "#e8724a";
  const match = (keywords: string[]) => keywords.some(k => name.includes(k));

  if (match(['أطفال', 'طفل'])) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="5" />
        <path d="M15.5 20c0-3-3.5-5-3.5-5s-3.5 2-3.5 5" />
        <path d="M9 9h.01" />
        <path d="M15 9h.01" />
        <path d="M10 11a3 3 0 0 0 4 0" />
      </svg>
    );
  }
  if (match(['نسائي', 'مرأة', 'نساء'])) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }
  if (match(['أسنان', 'سن'])) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s-4-2-4-7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v10c0 5-4 7-4 7z" />
        <path d="M12 22v-5" />
      </svg>
    );
  }
  if (match(['نفسي', 'نفسية'])) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a8 8 0 0 0-8 8c0 5 4 12 8 12s8-7 8-12a8 8 0 0 0-8-8z" />
        <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
        <path d="M12 14v4" />
      </svg>
    );
  }
  if (match(['عين', 'عيون', 'بصري'])) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }
  if (match(['طوارئ', 'اسعاف', 'إسعاف'])) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="8" width="20" height="10" rx="2" />
        <path d="M12 10v6" />
        <path d="M9 13h6" />
        <path d="M17 8V6a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2" />
        <circle cx="7" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
      </svg>
    );
  }
  if (match(['تغذي', 'طعام', 'حمية'])) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z" />
        <path d="M12 4v4" />
        <path d="M10 4s1-2 2-2 2 2 2 2" />
      </svg>
    );
  }
  
  // Default: General Medicine (Stethoscope)
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 4v4a10 10 0 0 0 20 0V4" />
      <path d="M12 14v4a2 2 0 0 0 2 2h2" />
      <circle cx="18" cy="20" r="2" />
    </svg>
  );
}
