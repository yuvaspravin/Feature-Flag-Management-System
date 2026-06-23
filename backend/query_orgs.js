import prisma from './src/config/prisma.js';

async function main() {
  const orgs = await prisma.organization.findMany();
  console.log('Orgs in DB:', orgs);
  const users = await prisma.user.findMany();
  console.log('Users in DB:', users);
  const features = await prisma.featureFlag.findMany();
  console.log('Features in DB:', features);
}

main().catch(console.error).finally(() => prisma.$disconnect());
