import { Module } from '@nestjs/common';
import { AnalyticsService } from './services/analytics.service';
import { AnalyticsResolver } from './controllers/analytics.resolver';
import { AnalyticsRepository } from './repositories/analytics.repository';

@Module({
  providers: [
    AnalyticsResolver,
    AnalyticsService,
    {
      provide: 'IAnalyticsRepository',
      useClass: AnalyticsRepository,
    },
  ],
})
export class AnalyticsModule {}
