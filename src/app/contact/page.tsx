export const metadata = {
  title: "Contact - Lume",
  description: "Pre-orders for the Lume One open March 2027. Get in touch.",
};

import Nav from "@/components/nav";
import Footer from "@/components/footer";
import WaitlistForm from "@/components/waitlist-form";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Nav />
      <main className="flex-1 max-w-[1400px] mx-auto px-6 py-24">
        <section className="max-w-[45ch]">
          <h1 className="text-5xl md:text-7xl font-bold leading-none tracking-tight mb-8">
            Contact
          </h1>
          <p className="text-lg text-foreground/60 leading-relaxed mb-12">
            Pre-orders for the Lume One open in March 2027. Leave your email and
            we’ll notify you when the order form goes live. No spam, no
            third-party lists.
          </p>
          <WaitlistForm />
          <p className="mt-8 text-sm text-foreground/40 font-mono uppercase tracking-wider">
            lume@camera.co · Kyoto, Japan
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
