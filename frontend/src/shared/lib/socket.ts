import { io } from 'socket.io-client'

const SOCKET_URL = 'http://localhost:4444'

export const socket = io(SOCKET_URL, {
  autoConnect: false,
  transports: ['websocket']
})
