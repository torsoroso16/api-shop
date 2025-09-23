import { Module } from '@nestjs/common';
import { AiResolver } from './controllers/ai.resolver';
import { AiService } from './services/ai.service';
import { AiRepository } from './repositories/ai.repository';

@Module({
  providers: [
    AiResolver,
    AiService,
    {
      provide: 'IAiRepository',
      useClass: AiRepository,
    },
  ],
})
export class AiModule {}
