import { PrismaClient } from '@prisma/client';
import { typeServiceData, reviewTagsData } from './static';

const prisma = new PrismaClient();

const MAX_USER_COUNT = 30;
const MAX_ADDRESS_COUNT = 20;
const MAX_SERVICE_COUNT = 50;
const MIN_CANDIDATURE_COUNT = 25;

async function main() {
  const env = process.env.NODE_ENV;

  console.log('🌱 Starting database seed...');
  console.log(`🌍 Environment: ${env ?? 'unknown'}`);

  console.log('🔹 Seeding type services...');
  await prisma.typeService.createMany({
    data: typeServiceData,
    skipDuplicates: true,
  });

  const typeServices = await prisma.typeService.findMany();
  console.log(`✅ Type services ready (${typeServices.length})`);

  console.log('🔹 Seeding review tags...');
  await prisma.reviewTag.createMany({
    data: reviewTagsData,
    skipDuplicates: true,
  });

  const reviewTags = await prisma.reviewTag.findMany();
  console.log(`✅ Review tags ready (${reviewTags.length})`);

  //if (env === 'production') {
    //console.log('🚫 Production environment detected — skipping dev seed');
    //return;
  //}

  const { ArithmeticRatingStrategy } = await import('./strategy');

  const {
    UserSeeder,
    AddressSeeder,
    ServiceSeeder,
    CandidatureSeeder,
    ServiceAddressSeeder,
    ReviewSeeder,
    RatingSeeder,
    ProfessionalExperienceSeeder,
  } = await import('./seeder');

  console.log('🔹 Seeding users...');
  await prisma.user.createMany({
    data: new UserSeeder(MAX_USER_COUNT, {
      userType: 'USER',
      hasAvatarProbability: 0.6,
      defaultPassword: '12345678',
    }).data,
    skipDuplicates: true,
  });

  const users = await prisma.user.findMany();
  console.log(`✅ Users ready (${users.length})`);

  console.log('🔹 Seeding professional experiences...');
  await prisma.professionalExperience.createMany({
    data: new ProfessionalExperienceSeeder(users, {
      maxPerUser: 3,
      latestExperienceCurrentProbability: 0.5,
    }).data,
  });
  console.log(
    `✅ Professional experiences ready (${await prisma.professionalExperience.count()})`
  );

  console.log('🔹 Seeding addresses...');
  await prisma.address.createMany({
    data: new AddressSeeder(MAX_ADDRESS_COUNT, users, {
      hasComplementProbability: 0.3,
    }).data,
    skipDuplicates: true,
  });
  const addresses = await prisma.address.findMany();
  console.log(`✅ Addresses seeded (${MAX_ADDRESS_COUNT})`);

  console.log('🔹 Seeding services...');
  await prisma.service.createMany({
    data: new ServiceSeeder(MAX_SERVICE_COUNT, users, typeServices, {
      hasEndDateProbability: 0.75,
      isRemoteProbability: 0.25,
      minCompletedCount: 10,
    }).data,
    skipDuplicates: true,
  });

  const services = await prisma.service.findMany();
  console.log(`✅ Services ready (${services.length})`);

  console.log('🔹 Seeding service addresses...');
  await prisma.serviceAddress.createMany({
    data: new ServiceAddressSeeder(services, addresses, {
      useUserAddressProbability: 0.7,
    }).data,
    skipDuplicates: true,
  });
  console.log('✅ Service addresses seeded');

  console.log('🔹 Seeding candidatures...');
  await prisma.candidature.createMany({
    data: new CandidatureSeeder(MIN_CANDIDATURE_COUNT, users, services, {
      maxPerUser: 4,
    }).data,
    skipDuplicates: true,
  });

  console.log('✅ Candidatures seeded');

  const { StatusType } = await import('@prisma/client');
  const selectedCandidatures = await prisma.candidature.findMany({
    where: { status: 'SELECTED' },
    select: { serviceId: true, userId: true },
  });
  const byService = new Map<string, string>();
  for (const { serviceId, userId } of selectedCandidatures) {
    if (!byService.has(serviceId)) byService.set(serviceId, userId);
  }
  for (const [serviceId, userId] of byService) {
    await prisma.service.updateMany({
      where: {
        id: serviceId,
        status: StatusType.OPEN,
      },
      data: {
        selectedUserId: userId,
        status: StatusType.IN_PROGRESS,
      },
    });
  }
  if (byService.size > 0) {
    console.log(
      `✅ ${byService.size} service(s) set to IN_PROGRESS (candidature selected)`
    );
  }

  console.log('🔹 Seeding reviews...');
  const reviewSeederData = new ReviewSeeder(services, reviewTags, {
    maxTagsPerReview: 3,
  }).data;
  for (const data of reviewSeederData) {
    await prisma.review.create({ data });
  }

  const reviews = await prisma.review.findMany();

  console.log(`✅ Reviews ready (${reviews.length})`);

  console.log(`🔹 Updating user ratings...`);
  const ratingSeederData = new RatingSeeder(
    users,
    services,
    reviews,
    new ArithmeticRatingStrategy()
  ).data;
  for (const data of ratingSeederData) {
    const { id, ...newRating } = data;
    await prisma.user.update({
      where: { id: id as string },
      data: newRating,
    });
  }
  console.log(`✅ User ratings ready`);

  console.log('🎉 Database seed completed successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('🔌 Prisma disconnected');
  })
  .catch(async (e) => {
    console.error('❌ Seed failed:', e);
    await prisma.$disconnect();
  });
