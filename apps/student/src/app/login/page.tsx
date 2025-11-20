'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Label,
} from '@marlion/ui';
import { ArrowLeft, LogIn, Mail, Phone, Chrome } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [authMethod, setAuthMethod] = useState<'email' | 'phone' | null>(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    // In production, implement Google Sign In
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  const handleSendOTP = async () => {
    setIsLoading(true);
    // In production, send OTP via Firebase
    setTimeout(() => {
      setIsLoading(false);
      setIsOtpSent(true);
    }, 1500);
  };

  const handleVerifyOTP = async () => {
    setIsLoading(true);
    // In production, verify OTP and login
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background p-4">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <LogIn className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Welcome Back</CardTitle>
            <CardDescription>Sign in to continue your internship journey</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Google Sign In */}
            <Button
              variant="outline"
              className="w-full"
              onClick={handleGoogleSignIn}
              disabled={isLoading}
            >
              <Chrome className="mr-2 h-4 w-4" />
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            {/* Email Login */}
            {authMethod !== 'phone' && (
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="flex gap-2">
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    icon={<Mail className="h-4 w-4" />}
                    disabled={isOtpSent && authMethod === 'email'}
                  />
                  {(!isOtpSent || authMethod !== 'email') && (
                    <Button
                      onClick={() => {
                        setAuthMethod('email');
                        handleSendOTP();
                      }}
                      disabled={isLoading || !email}
                      isLoading={isLoading && authMethod === 'email' && !isOtpSent}
                    >
                      Send OTP
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* Phone Login */}
            {authMethod !== 'email' && (
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="flex gap-2">
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    icon={<Phone className="h-4 w-4" />}
                    disabled={isOtpSent && authMethod === 'phone'}
                  />
                  {(!isOtpSent || authMethod !== 'phone') && (
                    <Button
                      onClick={() => {
                        setAuthMethod('phone');
                        handleSendOTP();
                      }}
                      disabled={isLoading || !phone}
                      isLoading={isLoading && authMethod === 'phone' && !isOtpSent}
                    >
                      Send OTP
                    </Button>
                  )}
                </div>
              </div>
            )}

            {/* OTP Verification */}
            {isOtpSent && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    maxLength={6}
                  />
                </div>
                <Button
                  className="w-full"
                  onClick={handleVerifyOTP}
                  disabled={otp.length < 6 || isLoading}
                  isLoading={isLoading}
                  variant="gradient"
                >
                  Verify & Login
                </Button>
                <Button
                  variant="ghost"
                  className="w-full"
                  onClick={() => {
                    setIsOtpSent(false);
                    setOtp('');
                  }}
                >
                  Resend OTP
                </Button>
              </div>
            )}
          </CardContent>

          <CardFooter className="justify-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link href="/register" className="text-primary hover:underline">
                Register now
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
