import { Prisma, PrismaClient, User } from '@prisma/client';
import { genSalt, hash } from 'bcryptjs';

type CreateUserDTO = Omit<
  User,
  'id' | 'createdAt' | 'updatedAt' | 'birthDate'
> & {
  birthDate: string;
};

type UpdateUserDTO = Partial<Pick<User, 'phone' | 'avatarUrl' | 'password'>>;

const prisma = new PrismaClient();

export const createUserService = async (
  userData: CreateUserDTO
): Promise<User> => {
  const salt = await genSalt(10);
  const hashedPassword = await hash(userData.password, salt);

  const [day, month, year] = userData.birthDate.split('/');

  const birthDateISO = new Date(
    parseInt(year!),
    parseInt(month!) - 1,
    parseInt(day!)
  );

  return await prisma.user.create({
    data: {
      ...userData,
      password: hashedPassword,
      birthDate: birthDateISO,
      type: 'USER',
    },
  });
};

export const emailExists = async (email: string): Promise<boolean> => {
  const user = await prisma.user.findUnique({ where: { email } });
  return !!user;
};

export const cpfExists = async (cpf: string): Promise<boolean> => {
  const user = await prisma.user.findUnique({ where: { cpf } });
  return !!user;
};

export const updateUserService = async (
  id: string,
  userData: UpdateUserDTO
): Promise<User> => {
  const dataToUpdate = { ...userData };

  if (dataToUpdate.password) {
    const salt = await genSalt(10);
    dataToUpdate.password = await hash(dataToUpdate.password, salt);
  }

  return await prisma.user.update({
    where: { id },
    data: dataToUpdate,
  });
};

export const getUserById = async (id: string): Promise<User | null> => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

export type ReviewReceivedDTO = {
  id: string;
  stars: number;
  createdAt: Date;
  reviewerName: string;
  tagLabels: string[];
};

export const getReviewsReceivedByUserId = async (
  userId: string
): Promise<ReviewReceivedDTO[]> => {
  const rows = await prisma.$queryRaw<
    { id: string; stars: number; createdAt: Date; reviewerName: string }[]
  >`
    SELECT r.id, r.stars, r.createdAt, u.name as reviewerName
    FROM \`Review\` r
    INNER JOIN \`Service\` s ON r.serviceId = s.id
    INNER JOIN \`User\` u ON r.reviewerId = u.id
    WHERE (r.reviewerId = s.creatorId AND s.selectedUserId = ${userId})
       OR (r.reviewerId = s.selectedUserId AND s.creatorId = ${userId})
    ORDER BY r.createdAt DESC
  `;
  if (rows.length === 0) return [];
  const reviewIds = rows.map((r) => r.id);
  const tagRows = await prisma.$queryRaw<{ A: string; label: string }[]>`
    SELECT rt.A, t.label
    FROM \`_ReviewToReviewTag\` rt
    INNER JOIN \`ReviewTag\` t ON rt.B = t.id
    WHERE rt.A IN (${Prisma.join(reviewIds)})
  `;
  const tagsByReviewId = new Map<string, string[]>();
  for (const { A, label } of tagRows) {
    const arr = tagsByReviewId.get(A) ?? [];
    arr.push(label);
    tagsByReviewId.set(A, arr);
  }
  return rows.map((r) => ({
    id: r.id,
    stars: r.stars,
    createdAt: r.createdAt,
    reviewerName: r.reviewerName,
    tagLabels: tagsByReviewId.get(r.id) ?? [],
  }));
};
