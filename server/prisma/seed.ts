import { PrismaClient, Role, Language, PriceType } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Categories
  const catPlumbing = await prisma.serviceCategory.create({
    data: {
      name: 'Home Repair',
      nameUrdu: 'گھر کی مرمت',
      icon: 'hammer',
      gradient: ['#006994', '#00B4D8'],
      description: 'Plumbing, Electrician, Carpenters',
    }
  });

  const catWellness = await prisma.serviceCategory.create({
    data: {
      name: 'Mental Wellness',
      nameUrdu: 'ذہنی تندرستی',
      icon: 'brain',
      gradient: ['#B39DDB', '#7E57C2'],
      description: 'Counseling, Therapy',
    }
  });

  // 2. Users (Providers)
  const provider1User = await prisma.user.create({
    data: {
      phone: '+919999999991',
      name: 'Zahoor Ahmed',
      role: Role.PROVIDER,
      isVerified: true,
      language: Language.URDU,
    }
  });

  const provider2User = await prisma.user.create({
    data: {
      phone: '+919999999992',
      name: 'Ayesha Jan',
      role: Role.PROVIDER,
      isVerified: true,
      language: Language.ENGLISH,
    }
  });

  // 3. Provider Profiles
  const p1 = await prisma.providerProfile.create({
    data: {
      userId: provider1User.id,
      bio: 'Master Plumber with 15 years fixing leaks in Dal Lake houseboats.',
      experience: 15,
      rating: 4.9,
      totalReviews: 120,
      totalJobs: 300,
      isOnline: true,
    }
  });

  const p2 = await prisma.providerProfile.create({
    data: {
      userId: provider2User.id,
      bio: 'Certified Counselor helping Kashmiri youth handle stress.',
      experience: 8,
      rating: 4.8,
      totalReviews: 85,
      totalJobs: 150,
      isOnline: false,
    }
  });

  // 4. Provider Services
  await prisma.providerService.create({
    data: {
      providerId: p1.id,
      categoryId: catPlumbing.id,
      title: 'Pipe Leak Repair',
      description: 'Quick leak fix for any household pipe.',
      priceType: PriceType.FLAT,
      price: 500,
    }
  });

  await prisma.providerService.create({
    data: {
      providerId: p2.id,
      categoryId: catWellness.id,
      title: 'Stress Counseling Session',
      description: '1 hour virtual or in-person counseling.',
      priceType: PriceType.HOURLY,
      price: 1000,
      duration: 60,
    }
  });

  console.log('Database seeding completed successfully ✅');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
