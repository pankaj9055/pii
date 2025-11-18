import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "@shared/schema";

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });
export const db = drizzle({ client: pool, schema });

// Admin database connection for transaction verification and mod wallet data
// In development, defaults to main database if ADMIN_DB_URL is not set
// In production, ADMIN_DB_URL should always be set for security
const adminDbUrl = process.env.ADMIN_DB_URL || process.env.DATABASE_URL;

if (!adminDbUrl) {
  throw new Error(
    "ADMIN_DB_URL or DATABASE_URL must be set for admin database connection.",
  );
}

export const adminPool = new Pool({ connectionString: adminDbUrl });
export const adminDb = drizzle({ client: adminPool, schema });