import { Ai } from '../entities/ai.entity';

export interface IAiRepository {
  create(data: Partial<Ai>): Promise<Ai>;
}
