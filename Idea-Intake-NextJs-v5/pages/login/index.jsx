import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import LoginFooter from './components/LoginFooter';
import TrustIndicators from './components/TrustIndicators';

const Login = () => {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already authenticated
    const authToken = localStorage.getItem('authToken');
    if (authToken) {
      router.push('/dashboard');
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(59,130,246,0.1)_1px,transparent_0)] bg-[length:24px_24px]"></div>

      <div className="relative min-h-screen flex">
        {/* Left Side - Login Form */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            {/* Login Card */}
            <div className="bg-card border border-border rounded-xl shadow-elevated p-8">
              <LoginHeader />
              <LoginForm />
              <LoginFooter />
            </div>
          </div>
        </div>

        {/* Right Side - Trust Indicators (Desktop Only) */}
        <div className="hidden lg:flex lg:flex-1 items-center justify-center px-6 py-12 bg-muted/30">
          <TrustIndicators />
        </div>
      </div>

      {/* Mobile Trust Indicators */}
      <div className="lg:hidden bg-muted/30 px-6 py-12">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Trusted Innovation Platform
            </h3>
            <p className="text-sm text-muted-foreground">
              Empowering organizations to capture and implement breakthrough ideas
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <div className="text-2xl font-bold text-primary">10K+</div>
              </div>
              <div className="text-sm font-medium text-foreground">Ideas Submitted</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <div className="text-2xl font-bold text-primary">500+</div>
              </div>
              <div className="text-sm font-medium text-foreground">Companies Trust Us</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <div className="text-2xl font-bold text-primary">85%</div>
              </div>
              <div className="text-sm font-medium text-foreground">Implementation Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;