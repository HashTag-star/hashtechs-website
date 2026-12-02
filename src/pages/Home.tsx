import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { PreviewBanner } from "@/components/site/PreviewBanner";
import { Approach, Context, Intro, Services, Values, WorkPreview } from "@/components/site/Sections";
import { Showcase } from "@/components/site/Showcase";
import { ContactForm } from "@/components/site/ContactForm";

export function Home() {
  return (
    <>
      <PreviewBanner />
      <div className="relative">
        <Header overHero />
        <main id="main">
          <Hero />
          <Intro />
          <Services />
          <Showcase />
          <Context />
          <Approach />
          <WorkPreview />
          <Values />
          <section id="contact" className="px-5 py-20">
            <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
              <div>
                <p className="mono-label text-primary">Start here</p>
                <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Tell us what needs to work better.</h2>
                <p className="mt-4 text-muted-foreground">
                  Share the problem, the idea, or the thing that’s slowing your team down. We’ll take it from there.
                </p>
                <p className="mt-6 text-sm text-muted-foreground">
                  Based in Accra, Ghana · WhatsApp{" "}
                  <a className="font-medium text-primary underline underline-offset-4" href="https://wa.me/233509642787" target="_blank" rel="noopener noreferrer">
                    +233 50 964 2787
                  </a>{" "}
                  · Email{" "}
                  <a className="font-medium text-primary underline underline-offset-4" href="mailto:hashtechsinc@gmail.com">
                    hashtechsinc@gmail.com
                  </a>
                </p>
              </div>
              <ContactForm />
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  );
}
