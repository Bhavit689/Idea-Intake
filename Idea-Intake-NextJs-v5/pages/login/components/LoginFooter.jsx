'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '../../../components/AppIcon';

const LoginFooter = () => {
  return (
    <div className="mt-8 space-y-6">
      {/* Create Account Link */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link 
            href="/register" 
            className="text-primary hover:text-primary/80 font-medium transition-smooth"
          >
            Create account
          </Link>
        </p>
      </div>

      {/* Security Badges */}
      <div className="flex items-center justify-center space-x-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Shield" size={16} className="text-success" />
          <span>SSL Secured</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Lock" size={16} className="text-success" />
          <span>Enterprise Grade</span>
        </div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="CheckCircle" size={16} className="text-success" />
          <span>SOC 2 Compliant</span>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center pt-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} IdeaFlow. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginFooter;
