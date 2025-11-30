import {
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { MessageBody, SubscribeMessage } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway(3022, { cors: { origin: '*' } })
export class ChatService implements OnGatewayConnection, OnGatewayDisconnect {
  private rooms: { user: string; room: string }[] = [];
  @WebSocketServer() server: Server;

  handleConnection(@ConnectedSocket() client: Socket) {
    console.log('Connected', client.id);
    // this.server.emit('reply', 'Chat started');
    client.emit('reply', 'Chat started');
  }

  handleDisconnect(@ConnectedSocket() client: Socket) {
    console.log('Disconnected', client.id);
    const room = this.rooms.find((room) => room.user === client.id);
    if (!room) return;
    const roomIndex = this.rooms.indexOf(room);
    this.rooms.splice(roomIndex, 1);
    console.log(this.rooms.length);
    client.broadcast.to(room.room).emit('user-left', {
      message: `User left the chat: ${client.id}`,
    });
  }

  @SubscribeMessage('newMessage')
  handleMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() message: string,
  ) {
    const roomMessage = JSON.parse(message) as {
      room: string;
      message: string;
    };
    client.broadcast.to(roomMessage.room).emit('reply', roomMessage.message);
  }

  @SubscribeMessage('joinRoom')
  async handleJoin(
    @ConnectedSocket() client: Socket,
    @MessageBody() message: string,
  ) {
    const roomId = message;
    await client.join(roomId);
    this.rooms.push({ room: roomId, user: client.id });
    client.broadcast.to(roomId).emit('user-joined', {
      message: `New user join the chat: ${client.id}`,
    });
  }
}
