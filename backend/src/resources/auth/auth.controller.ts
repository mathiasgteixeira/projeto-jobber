import { Request, Response, NextFunction } from 'express';
import { StatusCodes } from 'http-status-codes';
import { authenticate } from './auth.service';
import { ApiResponse } from '../../types/ApiResponse';

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;

    const user = await authenticate(email, password);

    req.session.userId = user.id;

    const response = ApiResponse.success(user, 'Login successful');

    res.status(StatusCodes.OK).json(response);
  } catch (error) {
    next(error);
  }
};

const logout = (req: Request, res: Response, next: NextFunction) => {
  req.session.destroy((err) => {
    if (err) return next(err);

    res.clearCookie('connect.sid');

    return res.status(StatusCodes.OK).json({
      success: true,
      message: 'Logout successful',
    });
  });
};

export default { login, logout };
