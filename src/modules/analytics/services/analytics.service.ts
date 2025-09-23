import { Inject, Injectable } from '@nestjs/common';
import { IAnalyticsRepository } from 'src/core/repositories/i-analytics.repository';

@Injectable()
export class AnalyticsService {
  constructor(
    @Inject('IAnalyticsRepository')
    private readonly analyticsRepository: IAnalyticsRepository,
  ) {}

  findAll() {
    return this.analyticsRepository.findAll();
  }
}
