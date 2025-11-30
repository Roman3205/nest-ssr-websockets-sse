import { Controller, Sse } from '@nestjs/common';
import { interval, map } from 'rxjs';

@Controller()
export class AppController {
  @Sse('sse')
  timer() {
    return interval(1500).pipe(
      map(() => ({
        data: {
          time: new Date().toISOString(),
        },
      })),
    );
  }
}
