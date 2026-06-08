import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import RequireSubscription from "@/components/RequireSubscription";
import Index from "./pages/Index.tsx";
import IdeaFinder from "./pages/IdeaFinder.tsx";
import AuthPage from "./pages/Auth.tsx";
import Pricing from "./pages/Pricing.tsx";
import NotFound from "./pages/NotFound.tsx";
import ContentGenerator from "./pages/ContentGenerator.tsx";
import ContentCalendar from "./pages/ContentCalendar.tsx";
import ImagePostGenerator from "./pages/ImagePostGenerator.tsx";
import About from "./pages/About.tsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.tsx";
import TermsAndConditions from "./pages/TermsAndConditions.tsx";
import RefundPolicy from "./pages/RefundPolicy.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import Profile from "./pages/Profile.tsx";
import { Analytics } from "@vercel/analytics/react";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ScrollToTop />
          <Analytics />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditions />}
            />
            <Route path="/refund-policy" element={<RefundPolicy />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />

            <Route
              path="/content-generator"
              element={
                <RequireSubscription>
                  <ContentGenerator />
                </RequireSubscription>
              }
            />

            <Route
              path="/image-post-generator"
              element={
                <RequireSubscription>
                  <ImagePostGenerator />
                </RequireSubscription>
              }
            />

            <Route
              path="/content-calendar"
              element={
                <RequireSubscription>
                  <ContentCalendar />
                </RequireSubscription>
              }
            />

            <Route
              path="/idea-finder"
              element={
                <RequireSubscription>
                  <IdeaFinder />
                </RequireSubscription>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
