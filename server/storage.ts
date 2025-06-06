import { users, socialMediaAccounts, analyticsData, type User, type InsertUser, type SocialMediaAccount, type InsertSocialMediaAccount, type AnalyticsData, type InsertAnalyticsData, type DashboardMetrics, type PlatformMetrics } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getSocialMediaAccounts(userId: number): Promise<SocialMediaAccount[]>;
  createSocialMediaAccount(account: InsertSocialMediaAccount): Promise<SocialMediaAccount>;
  getAnalyticsData(accountId: number): Promise<AnalyticsData[]>;
  createAnalyticsData(data: InsertAnalyticsData): Promise<AnalyticsData>;
  getDashboardMetrics(userId: number): Promise<DashboardMetrics>;
  refreshAnalyticsData(userId: number): Promise<DashboardMetrics>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private socialMediaAccounts: Map<number, SocialMediaAccount>;
  private analyticsData: Map<number, AnalyticsData>;
  currentUserId: number;
  currentAccountId: number;
  currentAnalyticsId: number;

  constructor() {
    this.users = new Map();
    this.socialMediaAccounts = new Map();
    this.analyticsData = new Map();
    this.currentUserId = 1;
    this.currentAccountId = 1;
    this.currentAnalyticsId = 1;
    
    // Initialize with demo data
    this.initializeDemoData();
  }

  private initializeDemoData() {
    // Create demo user
    const demoUser: User = {
      id: 1,
      username: "demo_user",
      password: "password"
    };
    this.users.set(1, demoUser);

    // Create demo social media accounts
    const platforms = [
      { platform: 'facebook', accountId: 'demo_facebook' },
      { platform: 'instagram', accountId: 'demo_instagram' },
      { platform: 'twitter', accountId: 'demo_twitter' }
    ];

    platforms.forEach(({ platform, accountId }) => {
      const account: SocialMediaAccount = {
        id: this.currentAccountId++,
        userId: 1,
        platform,
        accountId,
        accessToken: `demo_token_${platform}`,
        isActive: 1,
        createdAt: new Date()
      };
      this.socialMediaAccounts.set(account.id, account);

      // Create demo analytics data
      this.generateDemoAnalyticsData(account.id, platform);
    });
  }

  private generateDemoAnalyticsData(accountId: number, platform: string) {
    const baseData = {
      facebook: { followers: 45247, engagementRate: 4.2, reach: 125000, impressions: 450000 },
      instagram: { followers: 62851, engagementRate: 6.1, reach: 185000, impressions: 580000 },
      twitter: { followers: 19426, engagementRate: 3.8, reach: 95000, impressions: 380000 }
    };

    const data = baseData[platform as keyof typeof baseData];
    if (!data) return;

    const analyticsEntry: AnalyticsData = {
      id: this.currentAnalyticsId++,
      accountId,
      platform,
      followers: data.followers,
      engagementRate: data.engagementRate,
      reach: data.reach,
      impressions: data.impressions,
      likes: Math.floor(data.impressions * 0.05),
      shares: Math.floor(data.impressions * 0.01),
      comments: Math.floor(data.impressions * 0.008),
      date: new Date()
    };

    this.analyticsData.set(analyticsEntry.id, analyticsEntry);
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getSocialMediaAccounts(userId: number): Promise<SocialMediaAccount[]> {
    return Array.from(this.socialMediaAccounts.values()).filter(
      account => account.userId === userId
    );
  }

  async createSocialMediaAccount(account: InsertSocialMediaAccount): Promise<SocialMediaAccount> {
    const id = this.currentAccountId++;
    const newAccount: SocialMediaAccount = { 
      ...account, 
      id,
      isActive: 1,
      createdAt: new Date()
    };
    this.socialMediaAccounts.set(id, newAccount);
    return newAccount;
  }

  async getAnalyticsData(accountId: number): Promise<AnalyticsData[]> {
    return Array.from(this.analyticsData.values()).filter(
      data => data.accountId === accountId
    );
  }

  async createAnalyticsData(data: InsertAnalyticsData): Promise<AnalyticsData> {
    const id = this.currentAnalyticsId++;
    const newData: AnalyticsData = { 
      ...data, 
      id,
      date: new Date()
    };
    this.analyticsData.set(id, newData);
    return newData;
  }

  async getDashboardMetrics(userId: number): Promise<DashboardMetrics> {
    const accounts = await this.getSocialMediaAccounts(userId);
    const metrics: DashboardMetrics = {
      totalFollowers: 0,
      engagementRate: 0,
      totalReach: 0,
      impressions: 0,
      platforms: {
        facebook: this.createEmptyPlatformMetrics(),
        instagram: this.createEmptyPlatformMetrics(),
        twitter: this.createEmptyPlatformMetrics()
      }
    };

    for (const account of accounts) {
      const analyticsDataList = await this.getAnalyticsData(account.id);
      const latestData = analyticsDataList[analyticsDataList.length - 1];
      
      if (latestData && (account.platform === 'facebook' || account.platform === 'instagram' || account.platform === 'twitter')) {
        const platformMetrics: PlatformMetrics = {
          followers: latestData.followers,
          engagementRate: latestData.engagementRate,
          reach: latestData.reach,
          impressions: latestData.impressions,
          likes: latestData.likes,
          shares: latestData.shares,
          comments: latestData.comments,
          weeklyData: this.generateWeeklyData(account.platform),
          isConnected: true,
          lastUpdated: new Date().toISOString()
        };

        metrics.platforms[account.platform] = platformMetrics;
        metrics.totalFollowers += latestData.followers;
        metrics.totalReach += latestData.reach;
        metrics.impressions += latestData.impressions;
      }
    }

    // Calculate average engagement rate
    const connectedPlatforms = Object.values(metrics.platforms).filter(p => p.isConnected);
    if (connectedPlatforms.length > 0) {
      metrics.engagementRate = connectedPlatforms.reduce((sum, p) => sum + p.engagementRate, 0) / connectedPlatforms.length;
    }

    return metrics;
  }

  async refreshAnalyticsData(userId: number): Promise<DashboardMetrics> {
    // Simulate data refresh by generating slightly different values
    const accounts = await this.getSocialMediaAccounts(userId);
    
    for (const account of accounts) {
      const currentData = await this.getAnalyticsData(account.id);
      const latestData = currentData[currentData.length - 1];
      
      if (latestData) {
        // Generate updated data with slight variations
        const variation = 0.05; // 5% variation
        const newData: InsertAnalyticsData = {
          accountId: account.id,
          platform: account.platform,
          followers: Math.floor(latestData.followers * (1 + (Math.random() - 0.5) * variation)),
          engagementRate: parseFloat((latestData.engagementRate * (1 + (Math.random() - 0.5) * variation)).toFixed(2)),
          reach: Math.floor(latestData.reach * (1 + (Math.random() - 0.5) * variation)),
          impressions: Math.floor(latestData.impressions * (1 + (Math.random() - 0.5) * variation)),
          likes: Math.floor(latestData.likes * (1 + (Math.random() - 0.5) * variation)),
          shares: Math.floor(latestData.shares * (1 + (Math.random() - 0.5) * variation)),
          comments: Math.floor(latestData.comments * (1 + (Math.random() - 0.5) * variation))
        };
        
        await this.createAnalyticsData(newData);
      }
    }

    return this.getDashboardMetrics(userId);
  }

  private createEmptyPlatformMetrics(): PlatformMetrics {
    return {
      followers: 0,
      engagementRate: 0,
      reach: 0,
      impressions: 0,
      likes: 0,
      shares: 0,
      comments: 0,
      weeklyData: [],
      isConnected: false,
      lastUpdated: new Date().toISOString()
    };
  }

  private generateWeeklyData(platform: string): { week: string; value: number }[] {
    const baseValues = {
      facebook: [3.8, 4.1, 4.5, 4.2],
      instagram: [5.2, 5.8, 6.1, 6.1],
      twitter: [420, 445, 438, 450]
    };

    const values = baseValues[platform as keyof typeof baseValues] || [0, 0, 0, 0];
    
    return values.map((value, index) => ({
      week: `Week ${index + 1}`,
      value
    }));
  }
}

export const storage = new MemStorage();
