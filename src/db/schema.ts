import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  uuid,
  jsonb,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// ============================================================
// Better Auth tables — these match Better Auth's expected schema
// We add custom fields to the user table via additionalFields
// ============================================================

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  // Custom fields for ScreenCraft
  stripeCustomerId: text("stripe_customer_id").unique(),
  subscriptionTier: text("subscription_tier").notNull().default("free"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  subscriptionStatus: text("subscription_status").default("active"),
  subscriptionPeriodEnd: timestamp("subscription_period_end"),
  creditsBalance: integer("credits_balance").notNull().default(5),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ============================================================
// ScreenCraft application tables
// ============================================================

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    name: text("name").notNull().default("Untitled Project"),
    description: text("description"),
    platform: text("platform").notNull().default("ios"),
    slides: jsonb("slides").notNull().default([]),
    settings: jsonb("settings").notNull().default({}),
    thumbnailUrl: text("thumbnail_url"),
    templateId: uuid("template_id"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("idx_projects_user_id").on(table.userId),
    index("idx_projects_updated_at").on(table.updatedAt),
  ]
);

export const templates = pgTable(
  "templates",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    description: text("description"),
    category: text("category").notNull(),
    tags: text("tags").array(),
    platform: text("platform").notNull().default("ios"),
    slides: jsonb("slides").notNull().default([]),
    thumbnailUrl: text("thumbnail_url").notNull(),
    previewUrls: text("preview_urls").array(),
    isPremium: boolean("is_premium").notNull().default(false),
    creditCost: integer("credit_cost").notNull().default(0),
    useCount: integer("use_count").notNull().default(0),
    createdBy: text("created_by").references(() => user.id),
    isPublished: boolean("is_published").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => [
    index("idx_templates_category").on(table.category),
    index("idx_templates_platform").on(table.platform),
    index("idx_templates_is_premium").on(table.isPremium),
  ]
);

export const deviceFrames = pgTable(
  "device_frames",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull(),
    platform: text("platform").notNull(),
    deviceType: text("device_type").notNull(),
    frameImageUrl: text("frame_image_url").notNull(),
    screenOffsetX: integer("screen_offset_x").notNull(),
    screenOffsetY: integer("screen_offset_y").notNull(),
    screenWidth: integer("screen_width").notNull(),
    screenHeight: integer("screen_height").notNull(),
    frameWidth: integer("frame_width").notNull(),
    frameHeight: integer("frame_height").notNull(),
    exportWidth: integer("export_width").notNull(),
    exportHeight: integer("export_height").notNull(),
    colors: jsonb("colors").default([]),
    sortOrder: integer("sort_order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [uniqueIndex("idx_device_frames_slug").on(table.slug)]
);

export const creditTransactions = pgTable(
  "credit_transactions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    amount: integer("amount").notNull(),
    balanceAfter: integer("balance_after").notNull(),
    type: text("type").notNull(),
    description: text("description"),
    stripePaymentIntentId: text("stripe_payment_intent_id"),
    metadata: jsonb("metadata").default({}),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [
    index("idx_credit_transactions_user_id").on(table.userId),
    index("idx_credit_transactions_created_at").on(table.createdAt),
  ]
);

export const exports = pgTable("exports", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),
  status: text("status").notNull().default("pending"),
  targetPlatform: text("target_platform").notNull(),
  targetDevice: text("target_device").notNull(),
  dimensions: jsonb("dimensions").notNull(),
  format: text("format").notNull().default("png"),
  quality: integer("quality").default(100),
  fileUrl: text("file_url"),
  fileSize: integer("file_size"),
  creditsUsed: integer("credits_used").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  completedAt: timestamp("completed_at"),
});

// ============================================================
// Schema object for Better Auth adapter
// ============================================================
export const schema = {
  user,
  session,
  account,
  verification,
  projects,
  templates,
  deviceFrames,
  creditTransactions,
  exports,
};
