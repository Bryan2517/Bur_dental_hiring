import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/services/authService';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

export default function LoginForm() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // We can also check if user is already logged in and redirect, 
    // but typically the page wrapper or protected route handles that.

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const { user } = await authService.signIn(email, password);

            if (user) {
                // Fetch role to determine redirect
                const role = await authService.getUserRole(user.id);

                if (role === 'employer') {
                    navigate('/employers');
                } else if (role === 'seeker') {
                    navigate('/jobseeker');
                } else {
                    navigate('/'); // Fallback
                }
            }
        } catch (err: any) {
            console.error('Login error:', err);
            setError(err.message || 'Failed to sign in');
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

            <Input
                label="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
            />

            <Input
                label="Password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
            />

            <Button
                type="submit"
                fullWidth
                loading={loading}
                variant="primary"
            >
                Sign in
            </Button>
        </form>
    );
}
