import { Link } from "react-router-dom";
import { ArrowLeft, BadgeCheck, Lightbulb, PenLine, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";
import NavbarLanding from "@/components/NavbarLanding";

const values = [
  {
    icon: Lightbulb,
    title: "Make ideation easier",
    copy: "We help creators and businesses move from blank page to clear content angles faster.",
  },
  {
    icon: PenLine,
    title: "Support better publishing",
    copy: "Our tools are designed for practical outputs like scripts, captions, hooks, blogs, and hashtags.",
  },
  {
    icon: BadgeCheck,
    title: "Keep creators in control",
    copy: "AI should speed up the draft, while you keep the final voice, judgment, and responsibility.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavbarLanding />

      <main className="px-4 py-12">
        <div className="container mx-auto max-w-5xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <section className="rounded-lg border border-border bg-card p-6 shadow-sm md:p-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" />
              About Content Magic Lab
            </div>

            <h1 className="max-w-3xl text-4xl font-bold tracking-normal md:text-5xl">
              AI content creation tools for creators, marketers, and founders.
            </h1>

            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                Content Magic Lab is a SaaS tool built to help people create
                useful content faster. The platform helps users generate ideas,
                hooks, scripts, captions, blog outlines, hashtags, newsletters,
                and social media content for multiple platforms.
              </p>
              <p>
                We believe content creation should feel organized, repeatable,
                and less stressful. Instead of jumping between scattered notes
                and prompts, users can use Content Magic Lab to move from idea
                discovery to publish-ready drafts in one focused workflow.
              </p>
              <p>
                Content Magic Lab is operated by Dynamic Media Craft. For
                support, questions, or business inquiries, contact us at{" "}
                <a
                  href="mailto:contentmagiclab@gmail.com"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  contentmagiclab@gmail.com
                </a>
                .
              </p>
            </div>
          </section>

          <section className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="landing-card-hover rounded-lg border border-border bg-card p-6"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <value.icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold">{value.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {value.copy}
                </p>
              </div>
            ))}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
