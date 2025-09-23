import { Injectable } from '@nestjs/common';
import { IAiRepository } from 'src/core/repositories/i-ai.repository';
import { Ai } from 'src/core/entities/ai.entity';

@Injectable()
export class AiRepository implements IAiRepository {
  create(data: Partial<Ai>): Promise<Ai> {
    return Promise.resolve({
      status: 'success',
      result: 'This response is from a mock api',
    });
  }
}
