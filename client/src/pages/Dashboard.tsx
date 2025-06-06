import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { PlatformSidebar } from "@/components/analytics/PlatformSidebar";
import { OverviewDashboard } from "@/components/analytics/OverviewDashboard";
import { PlatformDashboard } from "@/components/analytics/PlatformDashboard";
import { useTheme } from "@/components/ThemeProvider";
import { RefreshCw, BarChart3, Sun, Moon } from "lucide-react";
import { queryClient } from "@/lib/queryClient";
import type { Platform, DashboardMetrics } from "@shared/schema";

export default function Dashboard() {
  const [activePlatform, setActivePlatform] = useState<Platform>('overview');
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();

  const { data: metrics, isLoading, error } = useQuery<DashboardMetrics>({
    queryKey: ['/api/dashboard/metrics'],
    refetchInterval: 60000, // Refetch every minute
  });

  const refreshMutation = useMutation({
    mutationFn: () => fetch('/api/dashboard/refresh', { method: 'POST' }).then(res => res.json()),
    onSuccess: (data) => {
      queryClient.setQueryData(['/api/dashboard/metrics'], data);
      toast({
        title: "Data refreshed successfully!",
        description: "Your analytics data has been updated.",
      });
    },
    onError: () => {
      toast({
        title: "Refresh failed",
        description: "Failed to refresh analytics data. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleRefresh = () => {
    refreshMutation.mutate();
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">Failed to load dashboard data</p>
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400">No data available</p>
        </div>
      </div>
    );
  }

  const connectionStatus = {
    facebook: metrics.platforms.facebook.isConnected,
    instagram: metrics.platforms.instagram.isConnected,
    twitter: metrics.platforms.twitter.isConnected,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Social Media Dashboard
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleTheme}
                className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              >
                {theme === 'dark' ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </Button>
              
              {/* Refresh Button */}
              <Button
                onClick={handleRefresh}
                disabled={refreshMutation.isPending}
                className="bg-primary-500 text-white hover:bg-primary-600"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${refreshMutation.isPending ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
              
              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  John Doe
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <PlatformSidebar
          activePlatform={activePlatform}
          onPlatformChange={setActivePlatform}
          connectionStatus={connectionStatus}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {activePlatform === 'overview' ? (
            <OverviewDashboard metrics={metrics} />
          ) : (
            <PlatformDashboard
              platform={activePlatform}
              metrics={metrics.platforms[activePlatform]}
            />
          )}
        </main>
      </div>
    </div>
  );
}
