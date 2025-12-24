'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <Link href="/dashboard" className="inline-flex items-center justify-center mb-6">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-elevated">
          <Icon name="Lightbulb" size={28} color="white" />
        </div>
      </Link>

      {/* Brand Name */}
      <h1 className="text-3xl font-semibold text-foreground mb-2">IdeaFlow</h1>

      {/* Welcome Message */}
      <h2 className="text-xl font-medium text-foreground mb-2">Welcome back</h2>

      {/* Subtitle */}
      <p className="text-muted-foreground text-sm">
        Sign in to your account to continue managing ideas
      </p>
    </div>
  );
};

export default LoginHeader;
