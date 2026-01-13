import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/services/authService';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';
import { Database } from '@/types/database.types';

type UserRole = Database['public']['Enums']['user_role'];

export default function SignupForm() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'seeker' as UserRole, // Default to seeker
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleRoleChange = (role: UserRole) => {
        setFormData((prev) => ({ ...prev, role }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords don't match");
            setLoading(false);
            return;
        }

        try {
            const { user } = await authService.signUp({
                email: formData.email,
                password: formData.password,
                fullName: formData.fullName,
                role: formData.role,
            });

            if (user) {
                // Redirect based on role
                if (formData.role === 'employer') {
                    navigate('/employers');
                } else {
                    navigate('/jobseeker');
                }
            }
        } catch (err: any) {
            console.error('Signup error:', err);
            setError(err.message || 'Failed to sign up');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-md text-sm">
                    {error}
                </div>
            )}

            {/* Role Selection */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                    type="button"
                    onClick={() => handleRoleChange('seeker')}
                    className={`p-4 border rounded-lg text-center transition-all ${formData.role === 'seeker'
                        ? 'border-primary-600 bg-primary-50 text-primary-700 font-medium ring-1 ring-primary-600'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-600'
                        }`}
                >
                    <div className="text-lg mb-1">Job Seeker</div>
                    <div className="text-xs opacity-75">I'm looking for a job</div>
                </button>

                <button
                    type="button"
                    onClick={() => handleRoleChange('employer')}
                    className={`p-4 border rounded-lg text-center transition-all ${formData.role === 'employer'
                        ? 'border-primary-600 bg-primary-50 text-primary-700 font-medium ring-1 ring-primary-600'
                        : 'border-neutral-200 hover:border-neutral-300 text-neutral-600'
                        }`}
                >
                    <div className="text-lg mb-1">Employer</div>
                    <div className="text-xs opacity-75">I'm hiring talent</div>
                </button>
            </div>

            <Input
                label="Full Name"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
            />

            <Input
                label="Email Address"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
            />

            <Input
                label="Password"
                name="password"
                type="password"
                required
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
            />

            <Input
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                required
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
            />

            <Button
                type="submit"
                fullWidth
                loading={loading}
                variant="primary"
                size="lg"
            >
                Sign Up
            </Button>
        </form>
    );
}
