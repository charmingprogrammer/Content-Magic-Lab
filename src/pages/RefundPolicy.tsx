import { Link } from "react-router-dom";
import { ArrowLeft, CreditCard, Mail, RefreshCcw } from "lucide-react";
import Footer from "@/components/Footer";
import NavbarLanding from "@/components/NavbarLanding";

const policyItems = [
  {
    icon: CreditCard,
    title: "Subscription billing",
    copy: "Content Magic Lab subscriptions are billed in advance according to the plan and offer shown at checkout. Access begins after successful payment verification.",
  },
  {
    icon: RefreshCcw,
    title: "Cancellation",
    copy: "You may cancel future billing by contacting support. Cancellation stops future renewal access, but it does not automatically refund the current billing period unless required by law or approved by support.",
  },
  {
    icon: Mail,
    title: "Support requests",
    copy: "For payment, activation, duplicate charge, or cancellation help, email contentmagiclab@gmail.com with your account email, payment ID, and a short description of the issue.",
  },
];

const RefundPolicy = () => {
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
              Refund & Cancellation Policy
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Last updated: May 2, 2026
            </p>
            <p className="mt-6 text-muted-foreground">
              This policy explains how cancellations and refund requests are
              handled for Content Magic Lab subscriptions and paid access.
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {policyItems.map((item) => (
                <div
                  key={item.title}
                  className="landing-card-hover rounded-lg border border-border bg-background p-5"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 space-y-8">
              <section>
                <h2 className="text-xl font-semibold">Refund eligibility</h2>
                <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground">
                  <p>
                    Refunds may be considered for duplicate payments, failed
                    activation after successful payment, accidental charges, or
                    technical issues that prevent access and cannot be resolved
                    by support.
                  </p>
                  <p>
                    Refunds are generally not provided for change of mind,
                    unused time, dissatisfaction with AI-generated output after
                    access has been used, or failure to cancel before renewal,
                    unless required by applicable law.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold">How to request a refund</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Email{" "}
                  <a
                    href="mailto:contentmagiclab@gmail.com"
                    className="text-primary underline-offset-4 hover:underline"
                  >
                    contentmagiclab@gmail.com
                  </a>{" "}
                  within 7 days of the charge. Include your registered email,
                  Razorpay payment ID or order ID, payment date, amount, and the
                  reason for the request.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold">Refund processing time</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Approved refunds are initiated through the original payment
                  method where possible. Bank, card, UPI, or wallet processing
                  timelines may vary depending on Razorpay and the issuing
                  financial institution.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold">Plan changes and offers</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  Promotional pricing, trial offers, and launch offers may be
                  changed or withdrawn at any time. If a plan price changes, the
                  price shown at checkout controls the payment for that order.
                </p>
              </section>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default RefundPolicy;
