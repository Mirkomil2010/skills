import React from 'react';

interface CardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    tags?: string[];
}

export const Card = ({ title, description, icon, tags }: CardProps) => {
    return (
        <div className="group relative w-full overflow-hidden rounded-2xl bg-white/5 p-6 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:ring-gray-900/10 dark:bg-zinc-900/50 dark:ring-white/10 dark:hover:ring-white/20">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative z-10 flex flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 transition-colors group-hover:bg-violet-500 group-hover:text-white dark:bg-violet-400/10 dark:text-violet-400 dark:group-hover:bg-violet-400 dark:group-hover:text-zinc-900">
                    {icon || (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    )}
                </div>

                <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                        {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                        {description}
                    </p>
                </div>

                {tags && tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                        {tags.map((tag) => (
                            <span key={tag} className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800 dark:bg-white/10 dark:text-gray-200">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Glow effect on hover */}
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-violet-500/20 blur-xl transition-all duration-300 group-hover:bg-violet-500/30" />
        </div>
    );
};
