export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 md:py-20">
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
        Welcome to the <span className="text-indigo-600">Project Hub</span>
      </h1>
      <p className="mt-4 max-w-2xl text-base md:text-xl text-slate-500">
        A skeleton workspace built with Next.js Server Components, optimized for flawless mobile (375px) and desktop (1280px) responsiveness.
      </p>
    </div>
  );
}
