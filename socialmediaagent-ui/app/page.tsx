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
          <div className="mx-auto max-w-7xl px-8">
            <div className="mb-16 border-b border-[#D8D3C8] pb-8 text-center">
              <h2 className="mb-3 font-[family-name:var(--font-source-serif)] text-4xl font-bold tracking-tight text-[#111315]">
                Draft, Schedule, Engage.
              </h2>
              <p className="mx-auto max-w-2xl text-[#4B524C]">
                The complete editorial workflow, crafted for modern brand publishing teams.
              </p>
            </div>
            <div className="grid grid-cols-1 divide-y divide-[#D8D3C8] overflow-hidden rounded-sm border border-[#D8D3C8] bg-white md:grid-cols-3 md:divide-x md:divide-y-0">
              {/* Column 1 */}
              <div className="p-8 transition-colors hover:bg-[#FBF9F5]">
                <div className="mb-6 flex size-12 items-center justify-center rounded-sm border border-[#14532D]/25 bg-[#14532D]/10 text-[#14532D]">
                  <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75a2.25 2.25 0 01-1.364 2.313l-2.5 2.5a2.25 2.25 0 01-3.182 0l-2.5-2.5A2.25 2.25 0 0112.75 18V14" />
                  </svg>
                </div>
                <h4 className="mb-3 font-[family-name:var(--font-source-serif)] text-xl font-bold text-[#111315]">Strategic Drafting</h4>
                <p className="text-sm leading-relaxed text-[#4B524C]">
                  Generate context-aware content that aligns with current trends while staying rooted in your core brand pillars.
                </p>
              </div>
              {/* Column 2 */}
              <div className="p-8 transition-colors hover:bg-[#FBF9F5]">
                <div className="mb-6 flex size-12 items-center justify-center rounded-sm border border-[#1E40AF]/25 bg-[#1E40AF]/10 text-[#1E40AF]">
                  <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                </div>
                <h4 className="mb-3 font-[family-name:var(--font-source-serif)] text-xl font-bold text-[#111315]">Precision Scheduling</h4>
                <p className="text-sm leading-relaxed text-[#4B524C]">
                  Hit peak engagement windows automatically. Schedule every channel on a clean weekly broadsheet calendar.
                </p>
              </div>
              {/* Column 3 */}
              <div className="p-8 transition-colors hover:bg-[#FBF9F5]">
                <div className="mb-6 flex size-12 items-center justify-center rounded-sm border border-[#C83226]/25 bg-[#C83226]/10 text-[#C83226]">
                  <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                  </svg>
                </div>
                <h4 className="mb-3 font-[family-name:var(--font-source-serif)] text-xl font-bold text-[#111315]">Proactive Engagement</h4>
                <p className="text-sm leading-relaxed text-[#4B524C]">
                  Track platform-by-platform performance and publish when your audience is most receptive to authority.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-8">
            <div className="rounded-sm border border-[#123D28] bg-[#123D28] p-12 text-center text-[#FBF9F5] md:p-16">
              <h2 className="mb-6 font-[family-name:var(--font-source-serif)] text-4xl font-bold leading-tight md:text-5xl">
                Start your editorial <br />journey today.
              </h2>
              <p className="mx-auto mb-10 max-w-xl text-base text-[#C2D4C8]">
                Join teams building authority through cohesive brand voice, live previews, and automated scheduling.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Link href="/register">
                  <Button size="lg" className="rounded-sm bg-white px-8 py-4 text-base font-semibold text-[#123D28] hover:bg-[#F0EDE6]">
                    Start Curating
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="rounded-sm border-[#4ADE80]/40 bg-transparent px-8 py-4 text-base font-semibold text-white hover:bg-[#1B4D35]">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#D8D3C8] bg-[#F0EDE6] px-8 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="font-[family-name:var(--font-source-serif)] text-lg font-bold text-[#14532D]">SocialAgent</div>
            <p className="font-mono text-[11px] text-[#4B524C]">© 2026 SocialAgent. Editorial excellence in automation.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-[#4B524C]">
            <Link href="/help-center" className="hover:text-[#14532D]">Help Center</Link>
            <Link href="/privacy-policy" className="hover:text-[#14532D]">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-[#14532D]">Terms of Service</Link>
            <Link href="/contact" className="hover:text-[#14532D]">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}