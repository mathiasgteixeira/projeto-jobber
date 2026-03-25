import { io } from 'socket.io-client'
import { BASE_URL } from './api/constants';

const SOCKET_URL = BASE_URL;


export const socket = io(SOCKET_URL, {
  withCredentials: true,
  transports: ['websocket', 'polling'],
});
