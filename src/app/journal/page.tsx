import Nav from "@/components/nav";
import Footer from "@/components/footer";

export const metadata = {
  title: "Journal - Lume",
  description: "Notes on film, light, and the quiet craft of analog photography.",
};

export default function JournalPage() {
  const posts = [
    {
      title: "Why shoot film in 2026?",
      date: "March 14, 2026",
      excerpt:
        "In an age of instant everything, choosing to wait 36 frames for a result feels like a quiet rebellion.",
    },
    {
      title: "Loading your first roll",
      date: "February 2, 2026",
      excerpt:
        "A step-by-step guide to loading 35mm film without the dreaded light leak.",
    },
    {
      title: "The zone focusing cheat sheet",
      date: "January 19, 2026",
      excerpt:
        "Pre-focus, stop down, and shoot from the hip — how rangefinder photographers capture the moment.",
    },
  ];

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Nav />
      <main className="flex-1 max-w-[1400px] mx-auto px-6 py-24">
        <section className="mb-20">
          <h1 className="text-5xl md:text-7xl font-bold leading-none tracking-tight mb-6">
            Journal
          </h1>
          <p className="text-lg text-foreground/60 max-w-[55ch]">
            Notes on film, light, and the quiet craft of analog photography.
          </p>
        </section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.title}
              className="border border-white/[.08] dark:border-black/[.08] rounded-2xl p-8 hover:border-accent/50 transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent/60 block mb-4">
                {post.date}
              </span>
              <h3 className="text-2xl font-bold mb-3">{post.title}</h3>
              <p className="text-foreground/60 leading-relaxed">
                {post.excerpt}
              </p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
