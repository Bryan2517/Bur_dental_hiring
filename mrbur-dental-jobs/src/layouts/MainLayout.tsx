import { useEffect } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import Button from '@/components/common/Button';

export default function MainLayout() {
  const navigate = useNavigate();
  const { user, loading, initializeAuth, signOut } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 flex flex-col">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-neutral-200/60">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <img src="/Mr_Bur_Logo.png" alt="MR.BUR Dental Jobs" className="h-12 w-auto object-contain" />
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/jobs" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">Find Jobs</Link>
            <Link to="/employers" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">For Employers</Link>
            <Link to="/jobseeker" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors">Job Seekers</Link>
          </nav>
          <div className="flex items-center gap-4">
            {loading ? (
              <div className="text-sm text-neutral-400 animate-pulse">Loading...</div>
            ) : user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-neutral-700 hidden sm:block">
                  {user.user_metadata?.full_name || user.email?.split('@')[0]}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSignOut}
                  className="border-neutral-200 hover:bg-neutral-50 hover:text-red-600 hover:border-red-200"
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors px-2">Log In</Link>
                <Link to="/signup">
                  <Button size="sm" className="bg-primary-600 hover:bg-primary-700 text-white shadow-soft hover:shadow-medium transition-all">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-neutral-200 pt-16 pb-8 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-sm">
            <div className="col-span-1 md:col-span-1">
              <img src="/Mr_Bur_Logo.png" alt="MR.BUR" className="h-10 w-auto mb-6 grayscale opacity-90" />
              <p className="text-neutral-500 leading-relaxed">
                Connecting exception dental professionals with leading clinics across Malaysia.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-4">Platform</h3>
              <ul className="space-y-3 text-neutral-500">
                <li><Link to="/jobs" className="hover:text-primary-600 transition-colors">Find Jobs</Link></li>
                <li><Link to="/employers" className="hover:text-primary-600 transition-colors">Post a Job</Link></li>
                <li><Link to="/pricing" className="hover:text-primary-600 transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-4">Company</h3>
              <ul className="space-y-3 text-neutral-500">
                <li><Link to="/about" className="hover:text-primary-600 transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-primary-600 transition-colors">Contact</Link></li>
                <li><Link to="/privacy" className="hover:text-primary-600 transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900 mb-4">Connect</h3>
              <p className="text-neutral-500 mb-2">support@mrbur.com</p>
              <p className="text-neutral-500">+60 12-345 6789</p>
            </div>
          </div>
          <div className="border-t border-neutral-100 mt-12 pt-8 text-center text-neutral-400 text-xs">
            &copy; {new Date().getFullYear()} MR.BUR Dental Jobs. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
