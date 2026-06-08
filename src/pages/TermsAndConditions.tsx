import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import NavbarLanding from "@/components/NavbarLanding";

const sections = [
  {
    title: "1. Acceptance of terms",
    body: "By accessing or using Content Magic Lab, you agree to these Terms & Conditions, our Privacy Policy, and any additional rules shown inside the service. If you do not agree, do not use the service.",
  },
  {
    title: "2. Service description",
    body: "Content Magic Lab provides AI-assisted tools for generating content ideas, hooks, scripts, captions, blog outlines, hashtags, newsletters, and other marketing or creator assets. Features may change, improve, or be removed over time.",
  },
  {
    title: "3. Accounts and security",
    body: "You are responsible for maintaining the confidentiality of your login credentials and for activity under your account. You must provide accurate account information and notify us if you suspect unauthorized access.",
  },
  {
    title: "4. Subscriptions and payments",
    body: "Paid features may require a subscription or one-time payment. Prices, billing periods, included features, and offers may change. Payments are processed by third-party payment providers, and your use of payment services may be subject to their terms.",
  },
  {
    title: "5. Acceptable use",
    body: "You may not use Content Magic Lab to create illegal, harmful, deceptive, infringing, abusive, hateful, sexually exploitative, or spam content. You may not reverse engineer, overload, scrape, resell, abuse, or attempt to bypass restrictions in the service.",
  },
  {
    title: "6. User content and ownership",
    body: "You retain your rights in prompts, inputs, and content you create, subject to the rights needed for us and our providers to operate and improve the service. You are responsible for ensuring that your inputs and published outputs do not violate laws, third-party rights, platform rules, or confidentiality obligations.",
  },
  {
    title: "7. AI output disclaimer",
    body: "AI-generated content may be inaccurate, incomplete, outdated, similar to other content, or unsuitable for your audience or legal requirements. You must review, edit, fact-check, and approve all outputs before use. Content Magic Lab does not guarantee engagement, ranking, revenue, virality, or business results.",
  },
  {
    title: "8. Intellectual property",
    body: "The Content Magic Lab brand, website, interface, software, workflows, design, and underlying technology are owned by us or our licensors. You may not copy, modify, distribute, or create derivative works from the service except as allowed by these terms.",
  },
  {
    title: "9. Third-party services",
    body: "The service may integrate with third-party providers for hosting, authentication, AI generation, payments, analytics, and other functions. We are not responsible for third-party services, outages, policies, or actions outside our control.",
  },
  {
    title: "10. Suspension and termination",
    body: "We may suspend or terminate access if you violate these terms, create risk for the service or other users, fail to pay required fees, or use the product in a harmful or unlawful way. You may stop using the service at any time.",
  },
  {
    title: "11. Limitation of liability",
    body: "To the maximum extent permitted by law, Content Magic Lab and its operators will not be liable for indirect, incidental, special, consequential, punitive, or lost-profit damages arising from your use of the service. Our total liability is limited to the amount you paid for the service in the three months before the claim.",
  },
  {
    title: "12. Changes to terms",
    body: "We may update these terms from time to time. Continued use of Content Magic Lab after updates means you accept the revised terms.",
  },
  {
    title: "13. Contact",
    body: "For questions about these terms, contact contentmagiclab@gmail.com.",
  },
];

const TermsAndConditions = () => {
  return (
    <div className="min-h-screen bg-background">
      <NavbarLanding />
      <main className="px-4 py-12">
        <article className="container mx-auto max-w-4xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="rounded-lg border border-border bg-card p-6 shadow-sm md:p-10">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Legal
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-normal">
              Terms & Conditions
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: May 2, 2026
            </p>

            <div className="mt-8 space-y-8">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-xl font-semibold">{section.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default TermsAndConditions;
