'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Head from 'next/head';

import { Card } from '@/components/ui/card';
import Header from '@/components/ui/Header';
import RegistrationHeader from './components/RegistrationHeader';
import RegistrationForm from './components/RegistrationForm';
import SecurityIndicators from './components/SecurityIndicators';
import RegistrationSteps from './components/RegistrationSteps';

const RegisterPage = () => {
  const pathname = usePathname();

  useEffect(() => {
    document.title = 'Register - IdeaFlow';
  }, []);

  return (
    <>
      <Head>
        <title>Register - IdeaFlow</title>
      </Head>

      <div className="min-h-screen bg-background text-foreground">
        <Header />

        <main className="pt-16">
          <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl w-full">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                
                {/* Left - Form */}
                <div className="w-full max-w-md mx-auto lg:mx-0 space-y-6">
                  <RegistrationHeader />
                  <Card className="p-8 shadow-lg border">
                    <RegistrationForm />
                  </Card>
                </div>

                {/* Right - Info */}
                <div className="w-full space-y-6">
                  <SecurityIndicators />
                  <RegistrationSteps />

                  <Card className="p-6 space-y-4">
                    <h3 className="text-lg font-semibold">Enterprise Features</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="space-y-2">
                        {[
                          'Idea submission & tracking',
                          'Collaborative feedback system',
                          'Advanced search & filtering',
                        ].map((feature) => (
                          <div key={feature} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary rounded-full" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-2">
                        {[
                          'Analytics & reporting',
                          'Status management workflow',
                          'Real-time notifications',
                        ].map((feature) => (
                          <div key={feature} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-primary rounded-full" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Card>

                  {/* Support */}
                  <div className="bg-muted/30 rounded-lg border p-6 space-y-3">
                    <h4 className="text-sm font-medium">Need Assistance?</h4>
                    <p className="text-xs text-muted-foreground">
                      Our support team is here to help you get started with IdeaFlow.
                    </p>
                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <span>📧</span>
                        <span>support@ideaflow.com</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span>📞</span>
                        <span>1-800-IDEAFLOW</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span>💬</span>
                        <span>Live chat available 9 AM - 5 PM EST</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <footer className="bg-card border-t py-8">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 text-sm text-muted-foreground">
              <div>© {new Date().getFullYear()} IdeaFlow. All rights reserved.</div>
              <div className="flex space-x-6">
                {['Privacy Policy', 'Terms of Service', 'Support'].map((text) => (
                  <a
                    key={text}
                    href="#"
                    className="hover:text-foreground transition-colors"
                  >
                    {text}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default RegisterPage;
