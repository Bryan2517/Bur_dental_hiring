import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';

export default function Home() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary-50/50">
                <div className="mx-auto max-w-7xl pb-24 pt-10 sm:pb-32 lg:grid lg:grid-cols-2 lg:gap-x-8 lg:px-8 lg:py-40">
                    <div className="px-6 lg:px-0 lg:pt-4">
                        <div className="mx-auto max-w-2xl lg:mx-0">
                            <div className="max-w-lg">
                                <div className="mt-24 sm:mt-32 lg:mt-16">
                                    <a href="#" className="inline-flex space-x-6">
                                        <span className="rounded-full bg-primary-600/10 px-3 py-1 text-sm font-semibold leading-6 text-primary-600 ring-1 ring-inset ring-primary-600/10">
                                            New features
                                        </span>
                                        <span className="inline-flex items-center space-x-2 text-sm font-medium leading-6 text-neutral-600">
                                            <span>Just shipped v1.0</span>
                                        </span>
                                    </a>
                                </div>
                                <h1 className="mt-10 text-4xl font-bold tracking-tight text-neutral-900 sm:text-6xl">
                                    Find Your Dream <span className="text-primary-600">Dental Job</span>
                                </h1>
                                <p className="mt-6 text-lg leading-8 text-neutral-600">
                                    The most trusted platform for dental professionals in Malaysia. Connecting exceptional talent with leading clinics.
                                </p>
                                <div className="mt-10 flex items-center gap-x-6">
                                    <Link to="/jobs">
                                        <Button size="lg" className="shadow-lg shadow-primary-600/20">Find Jobs</Button>
                                    </Link>
                                    <Link to="/employers">
                                        <Button variant="ghost" size="lg">Hiring Talent? <span aria-hidden="true">→</span></Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-20 sm:mt-24 md:mx-auto md:max-w-2xl lg:mx-0 lg:mt-0 lg:w-screen">
                        <div className="absolute inset-y-0 right-1/2 -z-10 -mr-10 w-[200%] skew-x-[-30deg] bg-white shadow-xl shadow-primary-600/10 ring-1 ring-primary-50 md:-mr-20 lg:-mr-36" aria-hidden="true" />
                        <div className="shadow-lg md:rounded-3xl">
                            <div className="bg-primary-500 [clip-path:inset(0)] md:[clip-path:inset(0_round_theme(borderRadius.3xl))]">
                                <div className="absolute -inset-y-px left-1/2 -z-10 ml-10 w-[200%] skew-x-[-30deg] bg-primary-100 opacity-20 ring-1 ring-inset ring-white md:ml-20 lg:ml-36" aria-hidden="true" />
                                <div className="relative px-6 pt-8 sm:pt-16 md:pl-16 md:pr-0">
                                    <div className="mx-auto max-w-2xl md:mx-0 md:max-w-none">
                                        <div className="w-screen overflow-hidden rounded-tl-xl bg-neutral-900 ring-1 ring-white/10">
                                            {/* Placeholder for an app screenshot or dashboard view */}
                                            <div className="flex bg-neutral-800/40 ring-1 ring-white/5">
                                                <div className="-mb-px flex text-sm font-medium leading-6 text-neutral-400">
                                                    <div className="border-b border-r border-b-white/20 border-r-white/10 bg-white/5 px-4 py-2 text-white">Jobs.tsx</div>
                                                    <div className="border-r border-neutral-600/10 px-4 py-2">App.tsx</div>
                                                </div>
                                            </div>
                                            <div className="px-6 pb-14 pt-6 text-white text-sm font-mono">
                            // Find the best dental jobs <br />
                                                const jobs = await db.jobs.findMany({'{'} <br />
                                                &nbsp;&nbsp;where: {'{'} industry: 'Dental' {'}'} <br />
                                                {'}'});
                                            </div>
                                        </div>
                                    </div>
                                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10 md:rounded-3xl" aria-hidden="true" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-t from-white sm:h-32" />
            </div>

            {/* Features Section */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-primary-600">Faster Hiring</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                        Everything you need to advance your dental career
                    </p>
                    <p className="mt-6 text-lg leading-8 text-neutral-600">
                        Whether you are a fresh graduate looking for your first role or an experienced specialist seeking a new challenge.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {[
                            {
                                name: 'Verified Clinics',
                                description: 'We verify every clinic to ensure safe and professional working environments for all candidates.',
                            },
                            {
                                name: 'Smart Matching',
                                description: 'Our algorithm matches your skills and preferences with the most suitable opportunities.',
                            },
                            {
                                name: 'Career Growth',
                                description: 'Access resources, salary guides, and career advice tailored for dental professionals.',
                            },
                        ].map((feature) => (
                            <div key={feature.name} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-neutral-900">
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-neutral-600">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
}
