import { Author } from '../entities/author.entity';
import { Paginator } from './i-user.repository';

export interface IAuthorRepository {
  create(data: Partial<Author>): Promise<Author>;
  findAll(options: { page: number; limit: number; text?: string }): Promise<Paginator<Author>>;
  findOne(args: { id?: number; slug?: string }): Promise<Author | null>;
  update(id: number, data: Partial<Author>): Promise<Author>;
  delete(id: number): Promise<void>;
  findTop(limit: number): Promise<Author[]>;
}
