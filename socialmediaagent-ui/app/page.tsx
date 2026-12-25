import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* TopNavBar */}
      <nav className="fixed top-0 z-50 w-full border-b border-[#D5D1C5] bg-[#FAF9F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
          <div className="font-[family-name:var(--font-source-serif)] text-2xl font-bold tracking-tight text-[#14532D]">
            SocialAgent
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="px-4 text-[#4B524C] hover:text-[#14532D]">
                Login
              </Button>
            </Link>
            <Link href="/register">
              <Button className="rounded-sm bg-[#14532D] px-6 py-2.5 font-semibold text-white hover:bg-[#166534]">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="border-b border-[#D5D1C5] bg-[#FAF9F5] pt-32 pb-20 md:pt-44 md:pb-32">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h1 className="mb-8 font-[family-name:var(--font-source-serif)] text-5xl font-bold leading-[1.05] tracking-tight text-[#111315] md:text-7xl">
                Your Personal <br />
                <span className="text-[#14532D] underline decoration-[#DC2626] decoration-2 underline-offset-8">
                  Social Newsroom.
                </span>
              </h1>
              <p className="mb-10 max-w-xl text-lg leading-relaxed text-[#4B524C] md:text-xl">
                Transform the chaos of social media into a curated stream of brand authority. Editorial precision meets automated publishing.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link href="/register">
                  <Button size="lg" className="rounded-sm bg-[#14532D] px-8 py-4 text-base font-semibold text-white hover:bg-[#166534]">
                    Start Curating
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="rounded-sm border-[#14532D] bg-white px-8 py-4 text-base font-semibold text-[#14532D] hover:bg-[#F1EFE8]">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative md:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#D5D1C5] bg-white">
                <img
                  className="h-full w-full object-cover"
                  alt="high-end modern workspace"
                  src="https://landingi.com/wp-content/uploads/2024/11/social_media_benefits-1-1.webp"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: The Art of Automation */}
        <section className="border-b border-[#D5D1C5] bg-[#F1EFE8] py-24">
          <div className="mx-auto max-w-7xl px-8">
            <div className="grid grid-cols-1 items-start gap-16 md:grid-cols-2">
              <div className="space-y-10">
                <h2 className="font-[family-name:var(--font-source-serif)] text-4xl font-bold leading-tight tracking-tight text-[#111315] md:text-5xl">
                  The Art of <br />
                  <span className="text-[#14532D]">Automation.</span>
                </h2>
                <div className="space-y-10 border-t border-[#D5D1C5] pt-8">
                  <div>
                    <h3 className="mb-3 font-[family-name:var(--font-source-serif)] text-2xl font-bold text-[#111315]">
                      AI-Powered Drafting
                    </h3>
                    <p className="max-w-md leading-relaxed text-[#4B524C]">
                      Our agent doesn&apos;t just write; it composes. Trained on the world&apos;s most engaging editorial styles to mirror your unique brand voice.
                    </p>
                  </div>
                  <div className="border-t border-[#D5D1C5] pt-8">
                    <h3 className="mb-3 font-[family-name:var(--font-source-serif)] text-2xl font-bold text-[#111315]">
                      Multi-Platform Cohesion
                    </h3>
                    <p className="max-w-md leading-relaxed text-[#4B524C]">
                      Maintain a singular aesthetic from LinkedIn to X. Unified narratives across every touchpoint without the repetitive fatigue.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative grid grid-cols-2 gap-4 pt-12">
                <div className="space-y-4">
                  <Card className="aspect-square shadow-sm">
                    <img className="w-full h-full object-contain rounded-xl" alt="AI-powered social media" src="/ai.png" />
                  </Card>
                  <Card className="aspect-[3/4] shadow-lg">
                    <img className="w-full h-full object-contain rounded-xl" alt="Analytics" src="/analytics.png" />
                  </Card>
                </div>
                <div className="space-y-4 pt-12">
                  <Card className="aspect-[3/4] shadow-lg">
                    <img className="w-full h-full object-contain rounded-xl" alt="Multiple social media platforms" src="/multiple.png" />
                  </Card>
                  <Card className="aspect-square shadow-lg">
                    <img className="w-full h-full object-contain rounded-xl" alt="Planning" src="/planning.png" />
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Feature Highlight (3-column) */}
        <section className="py-32 bg-background">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-24">
              <h2 className="text-4xl font-bold tracking-tight mb-4">Draft, Schedule, Engage.</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">The complete editorial workflow, reimagined for the digital age.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Column 1 */}
              <div className="bg-card p-10 rounded-2xl hover:bg-muted/50 transition-all duration-300">
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-8">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75a2.25 2.25 0 01-1.364 2.313l-2.5 2.5a2.25 2.25 0 01-3.182 0l-2.5-2.5A2.25 2.25 0 0112.75 18V14" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-4">Strategic Drafting</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Generate context-aware content that aligns with current trends while staying rooted in your core brand pillars.
                </p>
              </div>
              {/* Column 2 */}
              <div className="bg-card p-10 rounded-2xl hover:bg-muted/50 transition-all duration-300">
                <div className="w-16 h-16 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-8">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-4">Precision Scheduling</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Hit peak engagement windows automatically. Our algorithm learns when your audience is most receptive to authority.
                </p>
              </div>
              {/* Column 3 */}
              <div className="bg-card p-10 rounded-2xl hover:bg-muted/50 transition-all duration-300">
                <div className="w-16 h-16 rounded-xl bg-accent/30 flex items-center justify-center text-[#9f0044] mb-8">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold mb-4">Proactive Engagement</h4>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Identify and engage with key industry voices. Transform passive broadcasting into meaningful digital community.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-8">
            <div className="relative bg-foreground text-background rounded-[2rem] p-12 md:p-20 overflow-hidden text-center">
              {/* Background Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-primary/30 to-transparent -z-0"></div>
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Start your editorial <br />journey today.</h2>
                <p className="text-lg opacity-80 max-w-xl mx-auto mb-12">Join 2,500+ digital curators building authority through precision AI automation.</p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/register">
                    <Button size="lg" className="px-10 py-5 bg-primary text-primary-foreground rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl shadow-primary/40">
                      Get Early Access
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" className="px-10 py-5 bg-white border-2 border-primary text-primary rounded-full font-bold text-xl hover:bg-primary hover:text-white transition-all">
                      Request Demo
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 px-8">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-lg font-bold text-foreground">SocialAgent</div>
            <p className="text-sm text-muted-foreground text-center md:text-left">© 2024 SocialAgent AI. Editorial excellence in automation.</p>
          </div>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="text-muted-foreground hover:text-primary transition-all text-sm opacity-80 hover:opacity-100">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-muted-foreground hover:text-primary transition-all text-sm opacity-80 hover:opacity-100">Terms of Service</Link>
            <Link href="/contact" className="text-muted-foreground hover:text-primary transition-all text-sm opacity-80 hover:opacity-100">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}