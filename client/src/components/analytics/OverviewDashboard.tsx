import { MetricsCard } from "./MetricsCard";
import { AnalyticsChart } from "./AnalyticsChart";
import { Users, Heart, Eye, BarChart3 } from "lucide-react";
import { SiFacebook, SiInstagram, SiTwitter } from "react-icons/si";
import type { DashboardMetrics } from "@shared/schema";

interface OverviewDashboardProps {
  metrics: DashboardMetrics;
}

export function OverviewDashboard({ metrics }: OverviewDashboardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const followerGrowthData = [
    { week: 'Jan', value: 95000 },
    { week: 'Feb', value: 102000 },
    { week: 'Mar', value: 108000 },
    { week: 'Apr', value: 115000 },
    { week: 'May', value: 122000 },
    { week: 'Jun', value: metrics.totalFollowers }
  ];

  const platformDistributionData = [
    { name: 'Instagram', value: metrics.platforms.instagram.followers },
    { name: 'Facebook', value: metrics.platforms.facebook.followers },
    { name: 'Twitter', value: metrics.platforms.twitter.followers }
  ];

  const platformColors = ['#E4405F', '#1877F2', '#1DA1F2'];

  const metricsCards = [
    {
      title: "Total Followers",
      value: formatNumber(metrics.totalFollowers),
      change: "12.5%",
      changeType: "positive" as const,
      icon: Users,
      iconColor: "bg-blue-100 dark:bg-blue-900/20"
    },
    {
      title: "Engagement Rate",
      value: `${metrics.engagementRate.toFixed(1)}%`,
      change: "0.3%",
      changeType: "positive" as const,
      icon: Heart,
      iconColor: "bg-green-100 dark:bg-green-900/20"
    },
    {
      title: "Total Reach",
      value: formatNumber(metrics.totalReach),
      change: "18.2%",
      changeType: "positive" as const,
      icon: Eye,
      iconColor: "bg-purple-100 dark:bg-purple-900/20"
    },
    {
      title: "Impressions",
      value: formatNumber(metrics.impressions),
      change: "25.1%",
      changeType: "positive" as const,
      icon: BarChart3,
      iconColor: "bg-orange-100 dark:bg-orange-900/20"
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics Overview</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Your social media performance across all platforms</p>
      </div>
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metricsCards.map((card, index) => (
          <MetricsCard key={index} {...card} />
        ))}
      </div>
      
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <AnalyticsChart
          type="line"
          data={followerGrowthData}
          title="Follower Growth"
          color="#1976D2"
          dataKey="value"
        />
        
        <AnalyticsChart
          type="pie"
          data={platformDistributionData}
          title="Platform Distribution"
          colors={platformColors}
          dataKey="value"
        />
      </div>
      
      {/* Platform Breakdown */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Platform Performance</h3>
        </div>
        <div className="p-6">
          <div className="space-y-6">
            {[
              {
                platform: 'Facebook',
                icon: SiFacebook,
                color: 'bg-[#1877F2]',
                metrics: metrics.platforms.facebook,
                change: '+2.1%'
              },
              {
                platform: 'Instagram',
                icon: SiInstagram,
                color: 'bg-gradient-to-br from-[#E4405F] via-pink-500 to-yellow-500',
                metrics: metrics.platforms.instagram,
                change: '+3.2%'
              },
              {
                platform: 'Twitter',
                icon: SiTwitter,
                color: 'bg-[#1DA1F2]',
                metrics: metrics.platforms.twitter,
                change: '-0.5%'
              }
            ].map(({ platform, icon: Icon, color, metrics: platformMetrics, change }) => (
              <div key={platform} className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">{platform}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatNumber(platformMetrics.followers)} followers
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {platformMetrics.engagementRate.toFixed(1)}% engagement
                  </p>
                  <p className={`text-sm ${change.startsWith('+') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {change} this week
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
