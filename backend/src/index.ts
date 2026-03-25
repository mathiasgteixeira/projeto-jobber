import express from 'express';
import dotenv from 'dotenv';
import session from 'express-session';
import { env } from './utils/validateEnv';
import userRouter from './resources/users/users.router';
import authRouter from './resources/auth/auth.router';
import addressRouter from './resources/address/address.router';
import typeServiceRouter from './resources/typeService/typeService.router';
import serviceRouter from './resources/service/service.router';
import serviceAddressRouter from './resources/serviceAddress/serviceAddress.router';
import iaRouter from './resources/ia/ia.router';
import { errorHandler } from './middlewares/errorHandler';
import candidatureRouter from './resources/candidature/candidature.router';
import professionalExperienceRouter from './resources/professionalExperience/professionalExperience.router';
import reviewTagRouter from './resources/reviewTag/reviewTag.router';
import reviewRouter from './resources/review/review.router';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import { registerChatSocket } from './resources/chat/chat.socket';

dotenv.config();

const PORT = process.env.PORT ?? 4444;

const app = express();
app.set('trust proxy', 1);
app.set('query parser', 'extended');

app.use(express.json());

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);

const isProduction = process.env.NODE_ENV === 'production';

app.use(
  session({
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    proxy: isProduction,
    cookie: {
      secure: isProduction,
      httpOnly: true,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);

app.use('/v1/users', userRouter);
app.use('/v1/auth', authRouter);
app.use('/v1/address', addressRouter);
app.use('/v1/experiences', professionalExperienceRouter);
app.use('/v1/type-services', typeServiceRouter);
app.use('/v1/service', serviceRouter);
app.use('/v1/candidatures', candidatureRouter);
app.use('/v1/service/address', serviceAddressRouter);
app.use('/v1/ai', iaRouter);
app.use('/v1/review-tags', reviewTagRouter);
app.use('/v1/reviews', reviewRouter);

app.use(errorHandler());

const httpServer = http.createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
});

registerChatSocket(io);

httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
