import { Request, Response, NextFunction } from 'express';
import {
  updateUserService,
  getUserById,
  createUserService,
  emailExists,
  cpfExists,
  getReviewsReceivedByUserId,
} from './users.service';
import { ConflictError } from '../../errors/ConflictError';
import { uploadImageToImgBB } from '../../utils/imgbb';
import { env } from '../../utils/validateEnv';
import { BadRequestError } from '../../errors/BadRequestError';

const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, cpf } = req.body;

    if (await emailExists(email)) {
      throw new ConflictError('Já existe um usuário com este e-mail.', 'email');
    }

    if (await cpfExists(cpf)) {
      throw new ConflictError('Já existe um usuário com este CPF.', 'cpf');
    }

    const newUser = await createUserService(req.body);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPassword } = newUser;

    res.status(201).json(userWithoutPassword);
  } catch (error) {
    next(error);
  }
};

const getMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await getUserById(req.session.userId!);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    res.status(200).json(userWithoutPassword);
  } catch (error) {
    next(error);
  }
};

const getReviewsReceived = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const reviews = await getReviewsReceivedByUserId(id as string);
    res.status(200).json(reviews);
  } catch (error) {
    next(error);
  }
};

const getById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id as string);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    res.status(200).json(userWithoutPassword);
  } catch (error) {
    next(error);
  }
};

const updateMe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedUser = await updateUserService(req.session.userId!, req.body);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = updatedUser;
    res.status(200).json(userWithoutPassword);
  } catch (error) {
    next(error);
  }
};

const uploadAvatar = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!env.IMGBB_API_KEY) {
      throw new BadRequestError(
        'Upload de avatar não está configurado. Adicione IMGBB_API_KEY no .env do backend. Obtenha uma chave gratuita em: https://api.imgbb.com/'
      );
    }

    const file = req.file;
    if (!file?.buffer) {
      throw new BadRequestError(
        'Nenhuma imagem válida enviada. Use JPEG, PNG, GIF ou WebP (máx. 5 MB).'
      );
    }

    const maxSizeBytes = 5 * 1024 * 1024; // 5 MB (ImgBB aceita até 32 MB)
    if (file.size > maxSizeBytes) {
      throw new BadRequestError('A imagem deve ter no máximo 5 MB.');
    }

    const imageUrl = await uploadImageToImgBB(env.IMGBB_API_KEY, file.buffer);

    const updatedUser = await updateUserService(req.session.userId!, {
      avatarUrl: imageUrl,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = updatedUser;
    res.status(200).json(userWithoutPassword);
  } catch (error) {
    next(error);
  }
};

export default {
  create,
  getMe,
  getById,
  getReviewsReceived,
  updateMe,
  uploadAvatar,
};
