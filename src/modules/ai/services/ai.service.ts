import { Inject, Injectable } from '@nestjs/common';
import { IAiRepository } from 'src/core/repositories/i-ai.repository';
import { AiInput } from '../dto/ai.input';
import { Ai } from 'src/core/entities/ai.entity';

@Injectable()
export class AiService {
  constructor(
    @Inject('IAiRepository')
    private readonly aiRepository: IAiRepository,
  ) {}

  create(aiInput: AiInput): Promise<Ai> {
    return this.aiRepository.create(aiInput);
  }
}
