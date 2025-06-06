import { AnalyticsChart } from "./AnalyticsChart";
import { Card, CardContent } from "@/components/ui/card";
import { SiFacebook, SiInstagram, SiTwitter } from "react-icons/si";
import type { Platform, PlatformMetrics } from "@shared/schema";

interface PlatformDashboardProps {
  platform: Platform;
  metrics: PlatformMetrics;
}

export function PlatformDashboard({ platform, metrics }: PlatformDashboardProps) {
  if (platform === 'overview') return null;

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const platformConfig = {
    facebook: {
      name: 'Facebook',
      icon: SiFacebook,
      color: '#1877F2',
      bgColor: 'bg-[#1877F2]'
    },
    instagram: {
      name: 'Instagram',
      icon: SiInstagram,
      color: '#E4405F',
      bgColor: 'bg-gradient-to-br from-[#E4405F] via-pink-500 to-yellow-500'
    },
    twitter: {
      name: 'Twitter',
      icon: SiTwitter,
      color: '#1DA1F2',
      bgColor: 'bg-[#1DA1F2]'
    }
  };

  const config = platformConfig[platform];
  const Icon = config.icon;

  const metricCards = [
    {
      title: platform === 'facebook' ? 'Page Followers' : 'Followers',
      value: formatNumber(metrics.followers),
      change: `+${Math.floor(Math.random() * 2000 + 1000).toLocaleString()} this month`
    },
    {
      title: platform === 'facebook' ? 'Post Engagement' : 'Engagement Rate',
      value: `${metrics.engagementRate.toFixed(1)}%`,
      change: `+${(Math.random() * 0.5 + 0.1).toFixed(1)}% this month`
    },
    {
      title: platform === 'facebook' ? 'Page Reach' : platform === 'twitter' ? 'Impressions' : 'Reach',
      value: formatNumber(platform === 'twitter' ? metrics.impressions : metrics.reach),
      change: `+${Math.floor(Math.random() * 20 + 10)}% this month`
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center space-x-3">
          <div className={`w-8 h-8 ${config.bgColor} rounded-lg flex items-center justify-center`}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span>{config.name} Analytics</span>
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Detailed insights for your {config.name} presence
        </p>
      </div>
      
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {metricCards.map((card, index) => (
          <Card key={index} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardContent className="p-6">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{card.title}</h3>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{card.value}</p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-2">{card.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Platform Performance Chart */}
      <AnalyticsChart
        type={platform === 'instagram' ? 'line' : 'bar'}
        data={metrics.weeklyData}
        title={`${config.name} Performance`}
        color={config.color}
        dataKey="value"
      />
    </div>
  );
}
