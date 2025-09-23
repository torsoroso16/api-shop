import { Category } from '../entities/category.entity';
import { Paginator } from './i-user.repository';

export interface ICategoryRepository {
  create(data: Partial<Category>): Promise<Category>;
  findAll(options: {
    page: number;
    limit: number;
    text?: string;
    hasType?: { value: string };
    parent?: number | null;
  }): Promise<Paginator<Category>>;
  findOne(args: { id?: number; slug?: string }): Promise<Category | null>;
  update(id: number, data: Partial<Category>): Promise<Category>;
  delete(id: number): Promise<void>;
}
