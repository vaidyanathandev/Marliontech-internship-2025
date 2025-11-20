'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Textarea,
} from '@marlion/ui';
import { COLLEGES, YEARS_OF_STUDY, INTERNSHIP_STREAMS } from '@marlion/config';
import { ArrowLeft, ArrowRight, Mail, Phone, User, Chrome } from 'lucide-react';

const registrationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  college: z.string().min(1, 'Please select your college'),
  collegeOther: z.string().optional(),
  yearOfStudy: z.string().min(1, 'Please select your year'),
  department: z.string().min(2, 'Please enter your department'),
  internshipStream: z.string().min(1, 'Please select a stream'),
  internshipStartDate: z.string().min(1, 'Please select start date'),
  internshipEndDate: z.string().min(1, 'Please select end date'),
  specialRequests: z.string().optional(),
});

type RegistrationForm = z.infer<typeof registrationSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [authMethod, setAuthMethod] = useState<'email' | 'phone' | 'google' | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegistrationForm>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      college: '',
      collegeOther: '',
      yearOfStudy: '',
      department: '',
      internshipStream: '',
      internshipStartDate: '',
      internshipEndDate: '',
      specialRequests: '',
    },
  });

  const { register, handleSubmit, formState: { errors }, watch, setValue } = form;
  const selectedCollege = watch('college');

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    // In production, implement Google Sign In
    setTimeout(() => {
      setAuthMethod('google');
      setStep(2);
      setIsLoading(false);
    }, 1000);
  };

  const handleSendOTP = async () => {
    setIsVerifying(true);
    // In production, send OTP via Firebase
    setTimeout(() => {
      setIsVerifying(false);
      setStep(2);
    }, 1500);
  };

  const handleVerifyOTP = async () => {
    setIsLoading(true);
    // In production, verify OTP
    setTimeout(() => {
      setIsLoading(false);
      // OTP verified, proceed to registration
    }, 1000);
  };

  const onSubmit = async (data: RegistrationForm) => {
    setIsLoading(true);
    // In production, save to Firebase
    console.log('Registration data:', data);
    setTimeout(() => {
      setIsLoading(false);
      router.push('/interview');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-50 to-white dark:from-purple-950/20 dark:to-background p-4">
      <div className="w-full max-w-lg">
        <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              <User className="h-6 w-6 text-primary" />
            </div>
            <CardTitle>Student Registration</CardTitle>
            <CardDescription>
              {step === 1 && 'Choose your sign-up method'}
              {step === 2 && 'Complete your profile'}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {step === 1 && (
              <div className="space-y-4">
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

                {/* Email OTP */}
                {authMethod !== 'phone' && (
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="flex gap-2">
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        icon={<Mail className="h-4 w-4" />}
                        {...register('email')}
                        error={errors.email?.message}
                      />
                      <Button
                        onClick={() => {
                          setAuthMethod('email');
                          handleSendOTP();
                        }}
                        disabled={isVerifying || !watch('email')}
                        isLoading={isVerifying && authMethod === 'email'}
                      >
                        Send OTP
                      </Button>
                    </div>
                  </div>
                )}

                {/* Phone OTP */}
                {authMethod !== 'email' && (
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="flex gap-2">
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        icon={<Phone className="h-4 w-4" />}
                        {...register('phone')}
                        error={errors.phone?.message}
                      />
                      <Button
                        onClick={() => {
                          setAuthMethod('phone');
                          handleSendOTP();
                        }}
                        disabled={isVerifying || !watch('phone')}
                        isLoading={isVerifying && authMethod === 'phone'}
                      >
                        Send OTP
                      </Button>
                    </div>
                  </div>
                )}

                {/* OTP Verification */}
                {authMethod && authMethod !== 'google' && (
                  <div className="space-y-2">
                    <Label htmlFor="otp">Enter OTP</Label>
                    <div className="flex gap-2">
                      <Input
                        id="otp"
                        type="text"
                        placeholder="123456"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        maxLength={6}
                      />
                      <Button
                        onClick={handleVerifyOTP}
                        disabled={otp.length < 6 || isLoading}
                        isLoading={isLoading}
                      >
                        Verify
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    placeholder="Your full name"
                    {...register('name')}
                    error={errors.name?.message}
                  />
                </div>

                {/* College */}
                <div className="space-y-2">
                  <Label>College *</Label>
                  <Select
                    value={watch('college')}
                    onValueChange={(value) => setValue('college', value)}
                  >
                    <SelectTrigger error={errors.college?.message}>
                      <SelectValue placeholder="Select your college" />
                    </SelectTrigger>
                    <SelectContent>
                      {COLLEGES.map((college) => (
                        <SelectItem key={college.value} value={college.value}>
                          {college.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Other College */}
                {selectedCollege === 'other' && (
                  <div className="space-y-2">
                    <Label htmlFor="collegeOther">College Name *</Label>
                    <Input
                      id="collegeOther"
                      placeholder="Enter your college name"
                      {...register('collegeOther')}
                    />
                  </div>
                )}

                {/* Year of Study */}
                <div className="space-y-2">
                  <Label>Year of Study *</Label>
                  <Select
                    value={watch('yearOfStudy')}
                    onValueChange={(value) => setValue('yearOfStudy', value)}
                  >
                    <SelectTrigger error={errors.yearOfStudy?.message}>
                      <SelectValue placeholder="Select your year" />
                    </SelectTrigger>
                    <SelectContent>
                      {YEARS_OF_STUDY.map((year) => (
                        <SelectItem key={year.value} value={year.value}>
                          {year.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Department */}
                <div className="space-y-2">
                  <Label htmlFor="department">Department *</Label>
                  <Input
                    id="department"
                    placeholder="e.g., Computer Science"
                    {...register('department')}
                    error={errors.department?.message}
                  />
                </div>

                {/* Internship Stream */}
                <div className="space-y-2">
                  <Label>Internship Stream *</Label>
                  <Select
                    value={watch('internshipStream')}
                    onValueChange={(value) => setValue('internshipStream', value)}
                  >
                    <SelectTrigger error={errors.internshipStream?.message}>
                      <SelectValue placeholder="Choose your stream" />
                    </SelectTrigger>
                    <SelectContent>
                      {INTERNSHIP_STREAMS.map((stream) => (
                        <SelectItem key={stream.id} value={stream.id}>
                          {stream.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      {...register('internshipStartDate')}
                      error={errors.internshipStartDate?.message}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date *</Label>
                    <Input
                      id="endDate"
                      type="date"
                      {...register('internshipEndDate')}
                      error={errors.internshipEndDate?.message}
                    />
                  </div>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
                  <Textarea
                    id="specialRequests"
                    placeholder="Any special accommodations or requests..."
                    {...register('specialRequests')}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  variant="gradient"
                  isLoading={isLoading}
                >
                  Complete Registration
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            )}
          </CardContent>

          <CardFooter className="justify-center">
            <p className="text-sm text-muted-foreground">
              Already registered?{' '}
              <Link href="/login" className="text-primary hover:underline">
                Login here
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
