import { Changelog } from "@/components/changelog";
import { Demo } from "@/components/demo";
import { Features } from "@/components/features";
import { ClosingCta, Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Pricing } from "@/components/pricing";
import { Workflow } from "@/components/workflow";

export default function Page() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 left-1/2 hidden w-[1180px] -translate-x-1/2 border-x border-line/60 xl:block"
      />
      <div className="relative">
        <Nav />
        <main>
          <Hero />
          <Demo />
          <Workflow />
          <Features />
          <Pricing />
          <Changelog />
          <ClosingCta />
        </main>
        <Footer />
      </div>
    </div>
  );
}
