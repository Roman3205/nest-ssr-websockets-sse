import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { Chat, Prisma } from 'generated/prisma';

@Injectable()
export class AppService {
  constructor(private readonly db: DatabaseService) {}
  createMessage(data: Prisma.ChatCreateInput): Promise<Chat> {
    return this.db.chat.create({ data });
  }

  getMessages(): Promise<Chat[]> {
    return this.db.chat.findMany({});
  }
}
