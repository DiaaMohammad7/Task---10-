import { Server } from 'socket.io';
export function setupSocket(server) {
 const io = new Server(server);
 io.on('connection', socket => {
   io.emit('online_users', io.of('/').sockets.size);
   socket.on('disconnect', () => io.emit('online_users', io.of('/').sockets.size));
 });
 return io;
}
