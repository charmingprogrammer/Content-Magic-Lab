import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  AlertCircle,
  Check,
  ArrowLeft,
  Loader2,
  Edit,
  MessageCircle,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";
import { loadRazorpay } from "@/lib/razorpay";
import { toast } from "sonner";

const FEATURES = [
  "Unlimited AI content generations",
  "Full Idea Finder access (12 niches)",
  "Viral hooks, scripts, blogs, captions",
  "Twitter threads, hashtags, newsletters",
  "Save & bookmark your best ideas",
  "PDF export of every piece",
  "Priority generation speed",
  "Cancel anytime",
];

const WHATSAPP_SUPPORT_URL =
  "https://wa.me/918207529736?text=Hi%2C%20I%20need%20help%20with%20a%20payment%20issue%20on%20Content%20Magic%20Lab.";

interface RazorpayOrderResponse {
  amount: number;
  currency: string;
  error?: string;
  keyId: string;
  orderId: string;
}

interface RazorpayVerifyResponse {
  error?: string;
  success?: boolean;
}

interface RazorpayPaymentResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayFailureResponse {
  error?: {
    description?: string;
  };
}

interface RazorpayCheckout {
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailureResponse) => void,
  ) => void;
  open: () => void;
}

interface RazorpayCheckoutConstructor {
  new (options: {
    amount: number;
    currency: string;
    description: string;
    handler: (response: RazorpayPaymentResponse) => Promise<void>;
    key: string;
    modal: {
      ondismiss: () => void;
    };
    name: string;
    order_id: string;
    prefill: {
      email?: string;
    };
    theme: {
      color: string;
    };
  }): RazorpayCheckout;
}

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const Pricing = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const {
    isActive,
    isExpired,
    currentPeriodEnd,
    loading: subLoading,
    refresh,
  } = useSubscription();
  const [processing, setProcessing] = useState(false);

  const handleSubscribe = async () => {
    if (!user) {
      navigate("/auth", { state: { from: "/pricing" } });
      return;
    }

    setProcessing(true);
    try {
      const ok = await loadRazorpay();
      if (!ok) throw new Error("Could not load Razorpay. Please retry.");

      const { data, error } =
        await supabase.functions.invoke<RazorpayOrderResponse>(
          "razorpay-create-order",
        );
      if (error) throw error;
      if (!data?.orderId)
        throw new Error(data?.error || "Order creation failed");

      const Razorpay = (
        window as Window & { Razorpay?: RazorpayCheckoutConstructor }
      ).Razorpay;
      if (!Razorpay) throw new Error("Razorpay checkout did not load.");

      const rzp = new Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "Content Magic Lab",
        description: "Pro Monthly Subscription",
        order_id: data.orderId,
        prefill: {
          email: user.email ?? undefined,
        },
        theme: { color: "#7c3aed" },
        handler: async (resp) => {
          try {
            const { data: vData, error: vErr } =
              await supabase.functions.invoke<RazorpayVerifyResponse>(
                "razorpay-verify-payment",
                {
                  body: {
                    razorpay_order_id: resp.razorpay_order_id,
                    razorpay_payment_id: resp.razorpay_payment_id,
                    razorpay_signature: resp.razorpay_signature,
                  },
                },
              );
            if (vErr) throw vErr;
            if (!vData?.success)
              throw new Error(vData?.error || "Verification failed");
            toast.success("Pro plan activated!");
            await refresh();
            navigate("/");
          } catch (e) {
            toast.error(getErrorMessage(e, "Payment verification failed"));
          } finally {
            setProcessing(false);
          }
        },
        modal: {
          ondismiss: () => setProcessing(false),
        },
      });

      rzp.on("payment.failed", (resp) => {
        console.error(resp);
        toast.error(resp.error?.description || "Payment failed");
        setProcessing(false);
      });
      rzp.open();
    } catch (e) {
      toast.error(getErrorMessage(e, "Something went wrong"));
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background px-4 py-12">
      <div className="container mx-auto max-w-3xl">
        <div className="justify-between flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>
          <Link
            to={user ? "/profile" : "/auth"}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 mr-5"
          >
            <Edit className="w-4 h-4" /> {user ? "Edit account" : "Sign in"}
          </Link>
        </div>

        <Card className="relative overflow-hidden border-2 border-primary/30 shadow-2xl">
          <div className="absolute inset-0 gradient-bg opacity-5 pointer-events-none" />
          <CardHeader className="text-center pb-2 relative">
            <div className="text-sm uppercase tracking-wider text-primary font-semibold">
              Pro
            </div>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-3xl md:text-4xl font-bold line-through text-muted-foreground">
                &#8377;499
              </span>
              <span className="text-5xl md:text-6xl font-bold">&#8377;199</span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Billed monthly &middot; Cancel anytime
            </p>
          </CardHeader>
          <CardContent className="relative pt-6 space-y-6">
            <ul className="space-y-3">
              {FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </span>
                  <span className="text-sm">{f}</span>
                </li>
              ))}
            </ul>

            {isActive ? (
              <div className="text-center space-y-3 p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <p className="font-semibold text-green-600 dark:text-green-400">
                  You are subscribed to Pro
                </p>
                {currentPeriodEnd && (
                  <p className="text-xs text-muted-foreground">
                    Renews on {formatDate(currentPeriodEnd)}
                  </p>
                )}
                <Button
                  variant="hero"
                  className="w-full"
                  onClick={() => navigate("/")}
                >
                  Go to dashboard
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {isExpired && (
                  <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
                    <div className="flex gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600 dark:text-amber-400" />
                      <div className="space-y-1">
                        <p className="font-semibold text-amber-700 dark:text-amber-300">
                          Your Pro access has expired
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {currentPeriodEnd
                            ? `Your subscription expired on ${formatDate(
                                currentPeriodEnd,
                              )}. Buy again to continue using Pro services.`
                            : "Buy again to continue using Pro services."}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  variant="hero"
                  size="lg"
                  className="w-full h-12 text-base"
                  onClick={handleSubscribe}
                  disabled={processing || authLoading || subLoading}
                >
                  {processing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Opening
                      checkout...
                    </>
                  ) : user ? (
                    isExpired ? (
                      "Buy Pro again"
                    ) : (
                      "Subscribe with Razorpay"
                    )
                  ) : (
                    "Sign in & subscribe"
                  )}
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="w-full h-12 text-base"
                >
                  <a
                    href={WHATSAPP_SUPPORT_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Payment issue? Get help
                  </a>
                </Button>
              </div>
            )}
            <p className="text-center text-xs text-muted-foreground">
              Secured by Razorpay &middot; UPI, Cards, Netbanking, Wallets
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Pricing;
