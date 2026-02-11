import { Card } from "@/components/Card";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans selection:bg-violet-500/30">
      {/* Hero Section */}
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-24 sm:py-32 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
            Welcome to <span className="text-violet-600 dark:text-violet-400">Skills</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
            Showcasing premium design components built with Tailwind CSS.
            Responsive, accessible, and beautiful by default.
          </p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mx-auto max-w-7xl px-6 pb-24 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <Card
            title="Modern Architecture"
            description="Built on Next.js 14 using Server Components for optimal performance and SEO."
            tags={['Next.js', 'React', 'TypeScript']}
          />
          <Card
            title="Tailwind CSS"
            description="Utility-first CSS framework packed with classes that can be composed to build any design, directly in your markup."
            tags={['Styling', 'Design', 'CSS']}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.2 6 3 11l-.9-2.4c-.5-1.1-1.1-2.9-1.1-2.9C.5 4.3 1.8 3.5 1.8 3.5s2.2-1 4.4-.2C8.5 4.2 10.3 5 10.3 5l9.9 1z" />
                <path d="M9.8 10.8c-1.4 1.4-1.9 4-1.9 4 .3-3.1 2.3-5.2 3.6-6.6" />
              </svg>
            }
          />
          <Card
            title="Dark Mode Ready"
            description="Seamlessly switch between light and dark modes with built-in Tailwind support."
            tags={['UI/UX', 'Accessibility']}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            }
          />
          <Card
            title="Responsive Layout"
            description="Fluid grids and flexible layouts that adapt perfectly to any screen size, from mobile to desktop."
            tags={['Responsive', 'Mobile-First']}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="16" height="20" x="4" y="2" rx="2" ry="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" />
              </svg>
            }
          />
          <Card
            title="Interactive UI"
            description="Enhance user engagement with subtle animations, hover states, and transitions that feel alive."
            tags={['Animation', 'Interactivity']}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            }
          />
          <Card
            title="Component Driven"
            description="Encapsulated components that manage their own state, making complex UIs easy to build and maintain."
            tags={['React', 'Components']}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            }
          />
        </div>
      </div>
    </div>
  );
}
