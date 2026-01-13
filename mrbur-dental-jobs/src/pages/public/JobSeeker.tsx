import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';

const RESOURCES = [
    {
        title: "Resume Guide",
        category: "Career Advice",
        description: "How to craft a dental resume that stands out to clinic owners.",
        color: "bg-blue-50 text-blue-700"
    },
    {
        title: "Salary Report 2024",
        category: "Market Insights",
        description: "Average salaries for dentists, nurses, and specialists in Malaysia.",
        color: "bg-green-50 text-green-700"
    },
    {
        title: "Interview Tips",
        category: "Preparation",
        description: "Common technical and behavioral questions asked in dental interviews.",
        color: "bg-purple-50 text-purple-700"
    },
    {
        title: "APC Renewal Guide",
        category: "Compliance",
        description: "Step-by-step guide to renewing your Annual Practicing Certificate.",
        color: "bg-orange-50 text-orange-700"
    },
];

export default function JobSeeker() {
    return (
        <div className="bg-white min-h-screen">
            <div className="bg-neutral-900 py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                        Build Your Dental Career
                    </h1>
                    <p className="mt-4 text-lg text-neutral-400 max-w-2xl mx-auto">
                        Access tools, insights, and opportunities to take your professional journey to the next level.
                    </p>
                    <div className="mt-10">
                        <Link to="/jobs">
                            <Button size="lg" className="bg-white text-neutral-900 hover:bg-neutral-100 border-none">Browse Open Roles</Button>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-2xl font-bold text-neutral-900">Career Resources</h2>
                    <a href="#" className="text-primary-600 font-medium hover:text-primary-700">View all &rarr;</a>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {RESOURCES.map((resource, idx) => (
                        <div key={idx} className="group relative bg-white border border-neutral-200 rounded-2xl p-6 hover:shadow-lg transition-shadow cursor-pointer">
                            <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${resource.color} mb-4`}>
                                {resource.category}
                            </span>
                            <h3 className="text-lg font-bold text-neutral-900 group-hover:text-primary-600 transition-colors">
                                {resource.title}
                            </h3>
                            <p className="mt-2 text-sm text-neutral-500">
                                {resource.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Call to Action Banner */}
                <div className="mt-24 rounded-3xl bg-primary-600 px-6 py-12 sm:px-12 lg:py-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold text-white mb-2">Ready to find your next role?</h2>
                        <p className="text-primary-100 text-lg">Create your profile and let employers find you.</p>
                    </div>
                    <div className="relative z-10">
                        <Link to="/signup">
                            <Button size="lg" className="bg-white text-primary-600 hover:bg-primary-50 border-none">Create Free Profile</Button>
                        </Link>
                    </div>

                    {/* Decorative circles */}
                    <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-primary-500 opacity-20 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-primary-700 opacity-20 blur-3xl"></div>
                </div>
            </div>
        </div>
    )
}
