import { Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24">
      {/* Abstract background glows */}
      <div className="absolute top-0 left-1/4 -z-10 h-[250px] w-[250px] rounded-full bg-primary/10 blur-[100px] dark:bg-primary/20" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-[120px] dark:bg-indigo-500/20" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary mb-6 animate-pulse">
          <Sparkles className="h-3.5 w-3.5" />
          <span>The Beyond Publication</span>
        </div>

        {/* Hero Title */}
        <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl max-w-4xl mx-auto leading-[1.1] text-foreground">
          Discover the Frontier of{" "}
          <span className="bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">
            Tech & Design
          </span>
        </h1>

        {/* Hero Description */}
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
          Thought leadership, detailed deep-dives, and frontend engineering insights
          compiled for software builders and designer-engineers.
        </p>

        {/* Divider */}
        <div className="mt-12 mx-auto w-16 h-1 rounded-full bg-border" />
      </div>
    </section>
  );
}
