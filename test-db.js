const { PrismaClient } = require('@prisma/client');
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    const name = "Test User";
    const email = "test@example.com";
    const password = "password123";
    
    console.log("Hashing password...");
    const hashedPassword = await bcrypt.hash(password, 10);
    
    console.log("Creating user in Prisma...");
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });
    console.log("User created successfully:", user);
    
    // Clean up created user
    console.log("Cleaning up user...");
    await prisma.user.delete({ where: { id: user.id } });
    console.log("Cleanup finished.");
  } catch (error) {
    console.error("Database operation failed with error:", error);
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main();
