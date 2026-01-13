import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

const JOB_LISTINGS = [
    {
        id: 1,
        title: 'General Dentist',
        clinic: 'Smile Bright Dental Clinic',
        location: 'Kuala Lumpur',
        salary: 'RM 8,000 - RM 12,000',
        type: 'Full-time',
        posted: '2 days ago',
        tags: ['General', 'Restorative'],
    },
    {
        id: 2,
        title: 'Dental Nurse',
        clinic: 'Prestige Dental Care',
        location: 'Petaling Jaya',
        salary: 'RM 2,500 - RM 3,500',
        type: 'Full-time',
        posted: '1 day ago',
        tags: ['Nursing', 'Assisting'],
    },
    {
        id: 3,
        title: 'Orthodontist',
        clinic: 'OrthoSmile Specialist Centre',
        location: 'Penang',
        salary: 'RM 15,000 - RM 25,000',
        type: 'Part-time',
        posted: '5 days ago',
        tags: ['Specialist', 'Orthodontics'],
    },
];

export default function Jobs() {
    return (
        <div className="bg-neutral-50 min-h-screen pb-20">
            {/* Search Header */}
            <div className="bg-white border-b border-neutral-200">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-10">
                        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                            Find Dental Jobs in Malaysia
                        </h1>
                        <p className="mt-4 text-lg text-neutral-500">
                            Browse hundreds of openings from top clinics and laboratories.
                        </p>
                    </div>

                    <div className="max-w-4xl mx-auto bg-white p-4 rounded-xl shadow-lg border border-neutral-100 flex flex-col md:flex-row gap-4">
                        <div className="flex-grow">
                            <Input placeholder="Job title, keywords, or company" className="border-0 bg-neutral-50 focus:ring-0" containerClassName="h-full" />
                        </div>
                        <div className="w-full md:w-64">
                            <Input placeholder="Location (e.g. KL, Penang)" className="border-0 bg-neutral-50 focus:ring-0" containerClassName="h-full" />
                        </div>
                        <Button size="lg" className="w-full md:w-auto px-8">Search</Button>
                    </div>
                </div>
            </div>

            {/* Job List */}
            <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="space-y-6">
                    {JOB_LISTINGS.map((job) => (
                        <div key={job.id} className="bg-white rounded-lg border border-neutral-200 p-6 hover:shadow-md transition-shadow flex flex-col sm:flex-row justify-between items-start gap-4">
                            <div className="flex-grow">
                                <div className="flex items-start justify-between">
                                    <div>
                                        <h3 className="text-xl font-semibold text-primary-700">{job.title}</h3>
                                        <p className="text-neutral-900 font-medium mt-1">{job.clinic}</p>
                                    </div>
                                    <span className="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20 sm:hidden">
                                        {job.type}
                                    </span>
                                </div>

                                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                                    <div className="flex items-center gap-1">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                        {job.location}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {job.salary}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        {job.posted}
                                    </div>
                                </div>

                                <div className="mt-4 flex gap-2">
                                    {job.tags.map(tag => (
                                        <span key={tag} className="inline-flex items-center rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-800">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 min-w-[140px] items-end">
                                <span className="hidden sm:inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                                    {job.type}
                                </span>
                                <Button size="sm" variant="outline" className="w-full mt-2">View Details</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
