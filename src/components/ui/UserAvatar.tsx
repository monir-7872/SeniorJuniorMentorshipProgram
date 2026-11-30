'use client';

import React, { useState } from 'react';

interface UserAvatarProps {
  src?: string | null;
  alt?: string;
  name?: string;
  className?: string;
  showOnlineIndicator?: boolean;
  isOnline?: boolean;
  indicatorClassName?: string;
}

const AVATAR_COLORS = [
  'from-indigo-600 to-indigo-800 text-white',
  'from-purple-600 to-purple-800 text-white',
  'from-emerald-600 to-teal-800 text-white',
  'from-sky-600 to-blue-800 text-white',
  'from-violet-600 to-indigo-800 text-white',
  'from-rose-600 to-pink-800 text-white',
  'from-amber-600 to-orange-800 text-white',
];

function getInitials(name?: string): string {
  if (!name || !name.trim()) return 'ML';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getColor(name?: string): string {
  if (!name) return AVATAR_COLORS[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const idx = Math.abs(hash) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

export default function UserAvatar({
  src,
  alt = 'Profile avatar',
  name = '',
  className = 'w-10 h-10 rounded-2xl',
  showOnlineIndicator = false,
  isOnline = false,
  indicatorClassName = 'w-3 h-3 bottom-0 right-0',
}: UserAvatarProps) {
  const [hasError, setHasError] = useState(false);

  const initials = getInitials(name || alt);
  const colorGradient = getColor(name || alt);

  // If no src or failed to load, render clean initials avatar
  const renderFallback = () => (
    <div
      className={`bg-gradient-to-br ${colorGradient} flex items-center justify-center font-bold text-xs select-none shadow-xs shrink-0 ${className}`}
      title={name || alt}
    >
      <span>{initials}</span>
    </div>
  );

  return (
    <div className="relative inline-block shrink-0">
      {!src || hasError ? (
        renderFallback()
      ) : (
        <img
          src={src}
          alt={alt || name}
          onError={() => setHasError(true)}
          className={`object-cover object-top shrink-0 ${className}`}
          loading="lazy"
        />
      )}

      {showOnlineIndicator && (
        <span
          className={`absolute rounded-full border-2 border-white dark:border-[#151F32] ${indicatorClassName} ${
            isOnline ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'
          }`}
          title={isOnline ? 'Active now' : 'Offline'}
        />
      )}
    </div>
  );
}
