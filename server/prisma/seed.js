/**

Seed simple data: admin user, sample modules and challenges
*/
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: "admin@demo.com" },
    update: {},
    create: {
      name: "Admin",
      email: "admin@demo.com",
      password: "$2b$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx", // replace with bcrypt hash if desired
      role: "admin"
    }
  });

  await prisma.module.createMany({
    data: [
      { title: "Waste & Segregation", grade: "6-8", content: "Basics of waste management" },
      { title: "Water Conservation", grade: "9-10", content: "Home water audit steps" },
      { title: "Biodiversity in Punjab", grade: "6-12", content: "Local flora & fauna" }
    ],
    skipDuplicates: true
  });

  await prisma.challenge.createMany({
    data: [
      { title: "Plant a Native Sapling", description: "Plant and document a native sapling", points: 100 },
      { title: "Home Waste Audit (7 days)", description: "Track segregation for 7 days", points: 50 },
      { title: "Clean School Garden", description: "Organize a garden clean-up", points: 75 }
    ],
    skipDuplicates: true
  });

  console.log("Seed complete");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });