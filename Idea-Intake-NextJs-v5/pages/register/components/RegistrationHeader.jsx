'use client';

import Link from 'next/link';
import { Lightbulb, Zap, Users, TrendingUp } from 'lucide-react';

const RegistrationHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <Link
        href="/dashboard"
        className="inline-flex items-center space-x-3 mb-6 no-underline hover:opacity-90 transition"
      >
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow">
          <Lightbulb size={24} className="text-white" />
        </div>
        <span className="text-2xl font-bold text-foreground">IdeaFlow</span>
      </Link>

      {/* Header Content */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">
          Join Your Innovation Hub
        </h1>
        <p className="text-lg text-muted-foreground max-w-md mx-auto">
          Create your account to start submitting ideas and collaborating with your team
        </p>
      </div>

      {/* Benefits */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
          <Zap size={16} className="text-primary" />
          <span>Submit Ideas</span>
        </div>
        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
          <Users size={16} className="text-primary" />
          <span>Collaborate</span>
        </div>
        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
          <TrendingUp size={16} className="text-primary" />
          <span>Track Progress</span>
        </div>
      </div>
    </div>
  );
};

export default RegistrationHeader;
