// Dynamic lightweight Prisma fallback client wrapper
let prismaInstance: any = null;

try {
  const { PrismaClient } = require('@prisma/client');
  const globalForPrisma = global as unknown as { prisma: any };
  prismaInstance = globalForPrisma.prisma || new PrismaClient();
  if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prismaInstance;
} catch (e) {
  // Graceful fallback for client-side / local storage mode
  prismaInstance = null;
}

export const prisma = prismaInstance;
