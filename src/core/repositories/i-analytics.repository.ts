import { Analytics } from '../entities/analytics.entity';

export interface IAnalyticsRepository {
  findAll(): Promise<Analytics>;
}
