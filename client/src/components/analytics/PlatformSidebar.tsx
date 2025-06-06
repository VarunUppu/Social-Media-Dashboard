import { Button } from "@/components/ui/button";
import { BarChart3 } from "lucide-react";
import { SiFacebook, SiInstagram, SiTwitter } from "react-icons/si";
import type { Platform } from "@shared/schema";

interface PlatformSidebarProps {
  activePlatform: Platform;
  onPlatformChange: (platform: Platform) => void;
  connectionStatus: {
    facebook: boolean;
    instagram: boolean;
    twitter: boolean;
  };
}

export function PlatformSidebar({ activePlatform, onPlatformChange, connectionStatus }: PlatformSidebarProps) {
  const platforms = [
    {
      id: 'overview' as Platform,
      name: 'Overview',
      icon: BarChart3,
      color: 'text-primary-600 dark:text-primary-400',
      bgColor: 'bg-primary-50 dark:bg-primary-900/20',
      borderColor: 'border-primary-200 dark:border-primary-800'
    },
    {
      id: 'facebook' as Platform,
      name: 'Facebook',
      icon: SiFacebook,
      color: 'text-[#1877F2]',
      bgColor: 'bg-[#1877F2]',
      borderColor: 'border-gray-200 dark:border-gray-700',
      connected: connectionStatus.facebook
    },
    {
      id: 'instagram' as Platform,
      name: 'Instagram',
      icon: SiInstagram,
      color: 'text-[#E4405F]',
      bgColor: 'bg-gradient-to-br from-[#E4405F] via-pink-500 to-yellow-500',
      borderColor: 'border-gray-200 dark:border-gray-700',
      connected: connectionStatus.instagram
    },
    {
      id: 'twitter' as Platform,
      name: 'Twitter',
      icon: SiTwitter,
      color: 'text-[#1DA1F2]',
      bgColor: 'bg-[#1DA1F2]',
      borderColor: 'border-gray-200 dark:border-gray-700',
      connected: connectionStatus.twitter
    }
  ];

  return (
    <aside className="w-64 bg-white dark:bg-gray-800 shadow-sm border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Platforms</h2>
        
        <nav className="space-y-2">
          {platforms.map((platform) => {
            const isActive = activePlatform === platform.id;
            const Icon = platform.icon;
            
            return (
              <Button
                key={platform.id}
                variant="ghost"
                className={`w-full justify-start px-3 py-3 h-auto ${
                  isActive 
                    ? `bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border ${platform.borderColor}`
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                onClick={() => onPlatformChange(platform.id)}
              >
                <div className="flex items-center space-x-3 w-full">
                  {platform.id === 'overview' ? (
                    <Icon className="w-5 h-5" />
                  ) : (
                    <div className={`w-5 h-5 ${platform.bgColor} rounded flex items-center justify-center`}>
                      <Icon className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <span className="font-medium">{platform.name}</span>
                  {platform.connected !== undefined && (
                    <div className="ml-auto">
                      <div className={`w-2 h-2 rounded-full ${platform.connected ? 'bg-green-400' : 'bg-red-400'}`} />
                    </div>
                  )}
                </div>
              </Button>
            );
          })}
        </nav>
        
        <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-400 rounded-full" />
            <span className="text-sm font-medium text-green-700 dark:text-green-400">
              All platforms connected
            </span>
          </div>
          <p className="text-xs text-green-600 dark:text-green-500 mt-1">
            Last updated: 2 min ago
          </p>
        </div>
      </div>
    </aside>
  );
}
