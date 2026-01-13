import { Link } from 'react-router-dom';
import SignupForm from '@/components/auth/SignupForm';

export default function Signup() {
    return (
        <div className="flex min-h-[calc(100vh-4rem)] flex-1 flex-col justify-center px-6 py-12 lg:px-8 bg-neutral-50">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-neutral-900">
                    Create your account
                </h2>
                <p className="mt-2 text-center text-sm text-neutral-600">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
                        Sign in
                    </Link>
                </p>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white px-6 py-12 shadow-sm rounded-lg sm:px-12 border border-neutral-100">
                    <SignupForm />
                </div>
            </div>
        </div>
    );
}
