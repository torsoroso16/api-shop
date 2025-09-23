import { Injectable } from '@nestjs/common';
import { IAnalyticsRepository } from 'src/core/repositories/i-analytics.repository';
import { Analytics } from 'src/core/entities/analytics.entity';
import analyticsJson from '../analytics.json';
import { plainToClass } from 'class-transformer';

const analytics = plainToClass(Analytics, analyticsJson);

@Injectable()
export class AnalyticsRepository implements IAnalyticsRepository {
  private analytics = analytics;

  findAll(): Promise<Analytics> {
    return Promise.resolve(this.analytics);
  }
}
