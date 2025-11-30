import { Controller, Get, Render } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('chat')
  @Render('index')
  chatPage(): void {
    return;
  }

  @Get('messages')
  getMessages() {
    return this.appService.getMessages();
  }
}
