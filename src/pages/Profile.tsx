import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  User,
  LogOut,
  Mail,
  Lock,
  Trash2,
  ArrowLeft,
  Shield,
  Zap,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/hooks/useAuth";
import { useSubscription } from "@/hooks/useSubscription";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

const Profile = () => {
  const { user, loading, signOut } = useAuth();
  const {
    isActive,
    isExpired,
    status,
    currentPeriodEnd,
    loading: subscriptionLoading,
  } = useSubscription();
  const [deletingAccount, setDeletingAccount] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth", { state: { from: "/profile" } });
    }
  }, [user, loading, navigate]);

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error("Failed to logout");
      console.error(error);
    }
  };

  const handleDeleteAccount = async () => {
    if (deletingAccount) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This action cannot be undone.",
    );
    if (!confirmed) return;

    setDeletingAccount(true);
    try {
      const { error } = await supabase.functions.invoke("delete-account", {
        method: "POST",
      });
      if (error) throw error;

      try {
        await signOut();
      } catch (signOutError) {
        console.warn(
          "Account deleted, but local sign-out failed",
          signOutError,
        );
      }
      toast.success("Account deleted successfully");
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to delete account"));
      console.error(error);
      setDeletingAccount(false);
    }
  };

  const handleChangePassword = async () => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        user?.email || "",
      );
      if (error) throw error;
      toast.success("Password reset link sent to your email");
    } catch (error) {
      toast.error("Failed to send reset link");
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your profile...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="px-4 ">
        <div className="container mx-auto max-w-2xl">
          <Button
            variant="ghost"
            className="mb-8 gap-2"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <div className="space-y-6">
            {/* Profile Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-600 flex items-center justify-center">
                        <User className="h-5 w-5 text-white" />
                      </div>
                      My Profile
                    </CardTitle>
                    <CardDescription>
                      Manage your account settings and preferences
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Email */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Email Address
                  </label>
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 p-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{user.email}</p>
                      <p className="text-xs text-muted-foreground">
                        {user.email_confirmed_at ? "Verified" : "Not verified"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* User ID */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    User ID
                  </label>
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 p-3">
                    <Shield className="h-5 w-5 text-muted-foreground" />
                    <p className="text-sm font-mono text-muted-foreground break-all">
                      {user.id}
                    </p>
                  </div>
                </div>

                {/* Account Created */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-muted-foreground">
                    Account Created
                  </label>
                  <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/50 p-3">
                    <Zap className="h-5 w-5 text-muted-foreground" />
                    <p className="text-sm">
                      {user.created_at
                        ? new Date(user.created_at).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            },
                          )
                        : "Not available"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Settings */}
            {/* <Card>
              <CardHeader>
                <CardTitle className="text-lg">Account Settings</CardTitle>
                <CardDescription>
                  Manage your security and account preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start gap-2"
                  onClick={handleChangePassword}
                >
                  <Lock className="h-4 w-4" />
                  Change Password
                </Button>
              </CardContent>
            </Card> */}

            {/* Subscription Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Subscription</CardTitle>
                <CardDescription>
                  View your subscription status and usage
                </CardDescription>
              </CardHeader>
              <CardContent>
                {subscriptionLoading ? (
                  <Alert>
                    <Zap className="h-4 w-4" />
                    <AlertDescription>
                      Checking your subscription status...
                    </AlertDescription>
                  </Alert>
                ) : isActive ? (
                  <Alert className="border-green-500/30 bg-green-500/10">
                    <Zap className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <AlertDescription>
                      Pro is active
                      {currentPeriodEnd
                        ? ` until ${formatDate(currentPeriodEnd)}.`
                        : "."}
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Alert
                    variant={isExpired ? "destructive" : "default"}
                    className={
                      isExpired
                        ? "border-amber-500/30 bg-amber-500/10 text-foreground [&>svg]:text-amber-600"
                        : undefined
                    }
                  >
                    {isExpired ? (
                      <AlertCircle className="h-4 w-4" />
                    ) : (
                      <Zap className="h-4 w-4" />
                    )}
                    <AlertDescription>
                      {isExpired ? (
                        <>
                          Your Pro access expired
                          {currentPeriodEnd
                            ? ` on ${formatDate(currentPeriodEnd)}`
                            : ""}
                          . Buy again to continue using the services.
                        </>
                      ) : (
                        <>
                          You do not have an active Pro subscription
                          {status ? ` (${status})` : ""}.
                        </>
                      )}
                      <Button
                        variant="link"
                        className="ml-2 h-auto p-0"
                        onClick={() => navigate("/pricing")}
                      >
                        {isExpired ? "Buy again" : "View pricing plans"}
                      </Button>
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="border-destructive/50">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">
                  Danger Zone
                </CardTitle>
                <CardDescription>
                  Irreversible actions - handle with care
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="destructive"
                  className="w-full justify-start gap-2"
                  onClick={handleLogout}
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
                {/* <Button
                  variant="destructive"
                  className="w-full justify-start gap-2"
                  onClick={handleDeleteAccount}
                  disabled={deletingAccount}
                >
                  <Trash2 className="h-4 w-4" />
                  {deletingAccount ? "Deleting account..." : "Delete Account"}
                </Button> */}
              </CardContent>
            </Card>

            {/* Help Section */}
            <Card className="bg-muted/50 border-muted">
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground mb-3">
                  Need help? Have questions about your account?
                </p>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/about")}
                  >
                    About Us
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/privacy-policy")}
                  >
                    Privacy Policy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate("/terms-and-conditions")}
                  >
                    Terms & Conditions
                  </Button>
                  <a href="mailto:contentmagiclab@gmail.com" className="flex">
                    <Button variant="outline" size="sm">
                      Contact Support
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
