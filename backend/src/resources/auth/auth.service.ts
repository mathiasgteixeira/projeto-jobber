import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { UnauthorizedError } from '../../errors/UnauthorizedError';

const prisma = new PrismaClient();

export const authenticate = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new UnauthorizedError('Invalid email or password.');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    throw new UnauthorizedError('Invalid email or password.');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};
