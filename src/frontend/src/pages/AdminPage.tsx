import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQueryClient } from "@tanstack/react-query";
import { Flame, LayoutDashboard, LogOut } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import GalleryTab from "../components/admin/GalleryTab";
import HeroImageTab from "../components/admin/HeroImageTab";
import ServicesTab from "../components/admin/ServicesTab";
import SiteContentTab from "../components/admin/SiteContentTab";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsCallerAdmin } from "../hooks/useQueries";

export default function AdminPage() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin, isLoading: adminLoading } = useIsCallerAdmin();
  const [activeTab, setActiveTab] = useState("content");

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: unknown) {
      const err = error as Error;
      if (err?.message === "User is already authenticated") {
        await clear();
        setTimeout(() => login(), 300);
      }
    }
  };

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  // Loading state
  if (isAuthenticated && adminLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Skeleton className="h-12 w-48 bg-steel-surface mx-auto" />
          <Skeleton className="h-4 w-32 bg-steel-surface mx-auto" />
        </div>
      </div>
    );
  }

  // Not logged in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-yellow rounded-sm flex items-center justify-center mx-auto mb-4 yellow-glow">
              <Flame className="w-8 h-8 text-steel-deep" />
            </div>
            <h1 className="font-display font-900 text-2xl uppercase tracking-wider text-white mb-2">
              Admin Dashboard
            </h1>
            <p className="text-white/40 text-sm font-body">
              Panda Welding & Cutting Solution
            </p>
          </div>

          <div className="border border-yellow/20 bg-steel-surface rounded-sm p-8">
            <p className="text-white/60 text-sm font-body text-center mb-6">
              Login with Internet Identity to manage your website content.
            </p>
            <Button
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="w-full bg-yellow text-steel-deep font-display font-700 uppercase tracking-wider rounded-sm hover:bg-yellow/90 h-12"
            >
              {isLoggingIn ? "Logging in..." : "Login to Admin"}
            </Button>
          </div>

          <div className="mt-6 text-center">
            <a
              href="/"
              className="text-white/30 text-xs font-mono uppercase tracking-widest hover:text-yellow transition-colors"
            >
              ← Back to Website
            </a>
          </div>
        </motion.div>
      </div>
    );
  }

  // Not admin
  if (isAuthenticated && !isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-destructive/10 border border-destructive/30 rounded-sm flex items-center justify-center mx-auto">
            <Flame className="w-8 h-8 text-destructive" />
          </div>
          <h2 className="font-display font-700 text-xl uppercase tracking-wider text-white">
            Access Denied
          </h2>
          <p className="text-white/50 text-sm font-body max-w-xs">
            Your account does not have admin privileges for this site.
          </p>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-white/20 text-white/60 hover:border-yellow hover:text-yellow rounded-sm"
          >
            Logout
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header */}
      <header className="sticky top-0 z-40 border-b border-yellow/20 bg-steel-deep/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow rounded-sm flex items-center justify-center">
              <LayoutDashboard className="w-4 h-4 text-steel-deep" />
            </div>
            <div>
              <span className="font-display font-700 text-sm uppercase tracking-wider text-yellow">
                Admin Dashboard
              </span>
              <span className="hidden sm:inline text-white/30 font-body text-xs ml-2">
                — Panda Welding
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-white/50 hover:text-yellow text-xs font-mono uppercase tracking-wider transition-colors hidden sm:block"
            >
              View Site →
            </a>
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="sm"
              className="text-white/50 hover:text-yellow hover:bg-yellow/10 rounded-sm"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full mb-8 bg-steel-surface border border-white/10 p-1 rounded-sm h-auto">
            {[
              { value: "content", label: "Site Content" },
              { value: "services", label: "Services" },
              { value: "gallery", label: "Gallery" },
              { value: "hero", label: "Hero Image" },
            ].map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex-1 font-display font-600 text-xs uppercase tracking-wider rounded-sm data-[state=active]:bg-yellow data-[state=active]:text-steel-deep text-white/50 hover:text-white transition-all py-2.5"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="content">
            <SiteContentTab />
          </TabsContent>
          <TabsContent value="services">
            <ServicesTab />
          </TabsContent>
          <TabsContent value="gallery">
            <GalleryTab />
          </TabsContent>
          <TabsContent value="hero">
            <HeroImageTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
