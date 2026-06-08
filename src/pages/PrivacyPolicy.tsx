import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import NavbarLanding from "@/components/NavbarLanding";

const sections = [
  {
    title: "1. Information we collect",
    body: [
      "Account information such as your name, email address, authentication details, and subscription status.",
      "Content you enter or generate inside the tool, including prompts, topics, ideas, drafts, captions, scripts, and saved outputs.",
      "Payment and billing information processed through our payment provider. We do not store full card, UPI, or banking credentials on our servers.",
      "Usage information such as pages visited, features used, device type, browser type, approximate location, logs, and error information.",
    ],
  },
  {
    title: "2. How we use information",
    body: [
      "To create and manage your account, provide access to paid features, and operate the service.",
      "To generate AI-assisted content outputs based on your requests.",
      "To process payments, verify subscriptions, prevent fraud, and provide customer support.",
      "To improve reliability, security, user experience, product features, and marketing performance.",
      "To send important service updates, policy notices, and support communications.",
    ],
  },
  {
    title: "3. AI-generated content",
    body: [
      "Content Magic Lab uses third-party AI and infrastructure providers to process prompts and generate outputs.",
      "You should avoid submitting sensitive personal information, confidential business secrets, passwords, financial credentials, or regulated data unless you have the right and a clear need to do so.",
      "AI outputs may be inaccurate, incomplete, or unsuitable for your specific use. You are responsible for reviewing, editing, and validating generated content before publishing or relying on it.",
    ],
  },
  {
    title: "4. Sharing of information",
    body: [
      "We may share information with trusted service providers that help us operate the platform, including hosting, authentication, analytics, payment processing, email, and AI generation providers.",
      "We may disclose information if required by law, legal process, security investigation, enforcement of our terms, or protection of rights, users, and the public.",
      "We do not sell your personal information as a standalone product.",
    ],
  },
  {
    title: "5. Cookies and analytics",
    body: [
      "We may use cookies, local storage, and similar technologies to keep you signed in, remember preferences, secure the service, understand usage, and improve the product.",
      "You can control cookies through your browser settings, but disabling some storage may affect core functionality.",
    ],
  },
  {
    title: "6. Data retention",
    body: [
      "We retain account, subscription, support, and usage information for as long as needed to provide the service, comply with legal obligations, resolve disputes, and enforce agreements.",
      "Generated and saved content may remain in your account until deleted by you or removed according to our operational retention practices.",
    ],
  },
  {
    title: "7. Your choices",
    body: [
      "You may request access, correction, deletion, or export of your personal information by contacting us.",
      "You may cancel paid access according to the Refund & Cancellation Policy.",
      "You may opt out of non-essential marketing communications where available.",
    ],
  },
  {
    title: "8. Security",
    body: [
      "We use reasonable technical and organizational measures to protect information. No online service can guarantee complete security, so you should use a strong password and keep account credentials confidential.",
    ],
  },
  {
    title: "9. Children",
    body: [
      "Content Magic Lab is not intended for children under 13. If you believe a child has provided personal information, contact us so we can review and delete it where required.",
    ],
  },
  {
    title: "10. Contact",
    body: [
      "For privacy questions, requests, or complaints, contact contentmagiclab@gmail.com.",
    ],
  },
];

const PrivacyPolicy = () => {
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
              Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: May 2, 2026
            </p>
            <p className="mt-6 text-muted-foreground">
              This Privacy Policy explains how Content Magic Lab collects, uses,
              shares, and protects information when you use our website,
              application, AI content tools, payment flows, and related
              services.
            </p>

            <div className="mt-8 space-y-8">
              {sections.map((section) => (
                <section key={section.title}>
                  <h2 className="text-xl font-semibold">{section.title}</h2>
                  <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
                    {section.body.map((item) => (
                      <p key={item}>{item}</p>
                    ))}
                  </div>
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

export default PrivacyPolicy;
