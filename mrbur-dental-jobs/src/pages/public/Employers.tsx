import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';

export default function Employers() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <div className="relative isolate pt-14">
                <div className="py-24 sm:py-32 lg:pb-40">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="mx-auto max-w-3xl text-center">
                            <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl">
                                Hire the Best Dental Talent in Malaysia
                            </h1>
                            <p className="mt-6 text-lg leading-8 text-neutral-600">
                                Connect with thousands of verified dentists, nurses, and specialists.
                                Streamline your hiring process with our specialized dental recruitment platform.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-x-6">
                                <Link to="/signup">
                                    <Button size="lg">Post a Job for Free</Button>
                                </Link>
                                <Link to="/contact">
                                    <Button variant="outline" size="lg">Contact Sales</Button>
                                </Link>
                            </div>
                        </div>

                        <div className="mt-16 flow-root sm:mt-24">
                            <div className="-m-2 rounded-xl bg-neutral-900/5 p-2 ring-1 ring-inset ring-neutral-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                                <div className="bg-white rounded-md shadow-2xl h-64 md:h-96 w-full flex items-center justify-center text-neutral-400">
                                    <div className="text-center">
                                        <p className="text-lg font-medium">Dashboard Preview</p>
                                        <p className="text-sm">Candidate Management System</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Benefits Section */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 bg-neutral-50 rounded-3xl mb-24">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-primary-600">Why MR.BUR?</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                        Built for Dental Clinics
                    </p>
                </div>
                <div className="grid md:grid-cols-3 gap-12">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                        <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 text-blue-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 mb-3">Verified Candidates</h3>
                        <p className="text-neutral-600">All professionals on our platform verify their Annual Practicing Certificate (APC) and credentials.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                        <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 text-purple-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 mb-3">Fast Hiring</h3>
                        <p className="text-neutral-600">Our algorithm matches your job post with the most relevant candidates instantly.</p>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-100">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 text-green-600">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <h3 className="text-xl font-bold text-neutral-900 mb-3">Cost Effective</h3>
                        <p className="text-neutral-600">Save up to 70% compared to traditional recruitment agencies. No hidden fees.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
