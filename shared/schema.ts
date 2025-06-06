import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const socialMediaAccounts = pgTable("social_media_accounts", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  platform: text("platform").notNull(), // 'facebook', 'instagram', 'twitter'
  accountId: text("account_id").notNull(),
  accessToken: text("access_token").notNull(),
  isActive: integer("is_active").default(1),
  createdAt: timestamp("created_at").defaultNow(),
});

export const analyticsData = pgTable("analytics_data", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull(),
  platform: text("platform").notNull(),
  followers: integer("followers").notNull(),
  engagementRate: real("engagement_rate").notNull(),
  reach: integer("reach").notNull(),
  impressions: integer("impressions").notNull(),
  likes: integer("likes").default(0),
  shares: integer("shares").default(0),
  comments: integer("comments").default(0),
  date: timestamp("date").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertSocialMediaAccountSchema = createInsertSchema(socialMediaAccounts).pick({
  userId: true,
  platform: true,
  accountId: true,
  accessToken: true,
});

export const insertAnalyticsDataSchema = createInsertSchema(analyticsData).pick({
  accountId: true,
  platform: true,
  followers: true,
  engagementRate: true,
  reach: true,
  impressions: true,
  likes: true,
  shares: true,
  comments: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertSocialMediaAccount = z.infer<typeof insertSocialMediaAccountSchema>;
export type SocialMediaAccount = typeof socialMediaAccounts.$inferSelect;
export type InsertAnalyticsData = z.infer<typeof insertAnalyticsDataSchema>;
export type AnalyticsData = typeof analyticsData.$inferSelect;

export type Platform = 'facebook' | 'instagram' | 'twitter' | 'overview';

export interface DashboardMetrics {
  totalFollowers: number;
  engagementRate: number;
  totalReach: number;
  impressions: number;
  platforms: {
    facebook: PlatformMetrics;
    instagram: PlatformMetrics;
    twitter: PlatformMetrics;
  };
}

export interface PlatformMetrics {
  followers: number;
  engagementRate: number;
  reach: number;
  impressions: number;
  likes: number;
  shares: number;
  comments: number;
  weeklyData: {
    week: string;
    value: number;
  }[];
  isConnected: boolean;
  lastUpdated: string;
}
