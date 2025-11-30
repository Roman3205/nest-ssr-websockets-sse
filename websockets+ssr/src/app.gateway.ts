import {
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { AppService } from 'src/app.service';
import { Prisma } from 'generated/prisma';

@WebSocketGateway(3032, { cors: { origin: '*' } })
export class AppGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  constructor(private readonly appService: AppService) {}
  @WebSocketServer() server: Server;
  @SubscribeMessage('newMessage')
  async handleMessage(
    @MessageBody() data: Prisma.ChatCreateInput,
  ): Promise<void> {
    await this.appService.createMessage(data);
    this.server.emit('reply', data);
  }

  afterInit(server: any) {
    console.log(server);
  }

  handleConnection(client: Socket) {
    console.log('Connected ', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Disconnected ', client.id);
  }
}
