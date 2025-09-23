import { Injectable } from '@nestjs/common';
import { ICategoryRepository } from 'src/core/repositories/i-category.repository';
import { Category } from 'src/core/entities/category.entity';
import categoriesJson from '../categories.json';
import { plainToClass } from 'class-transformer';
import { Paginator } from 'src/core/repositories/i-user.repository';
import { paginate } from 'src/common/pagination/paginate';
import Fuse from 'fuse.js';

const categories = plainToClass(Category, categoriesJson);
const options = {
  keys: ['name', 'type.slug'],
  threshold: 0.3,
};
const fuse = new Fuse(categories, options);

@Injectable()
export class CategoryRepository implements ICategoryRepository {
  private categories: Category[] = categories;

  create(data: Partial<Category>): Promise<Category> {
    const newCategory = {
      id: this.categories.length + 1,
      ...data,
    };
    this.categories.push(newCategory);
    return Promise.resolve(newCategory);
  }

  findAll(options: {
    page: number;
    limit: number;
    text?: string;
    hasType?: { value: string };
    parent?: number;
  }): Promise<Paginator<Category>> {
    const { page, limit, text, hasType, parent } = options;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    let data: Category[] = this.categories;
    if (text?.replace(/%/g, '')) {
      const formatText = text?.replace(/%/g, '');
      data = fuse.search(formatText)?.map(({ item }) => item);
    }
    if (hasType?.value) {
      data = fuse.search(hasType.value as unknown)?.map(({ item }) => item);
    }
    if (parent === null) {
        data = data.filter(({ parent: parentValue }) => parentValue === null);
    }
    const results = data.slice(startIndex, endIndex);
    const paginatorInfo = paginate(data.length, page, limit, results.length);
    return Promise.resolve({
      data: results,
      paginatorInfo: {
        total: paginatorInfo.total,
        currentPage: paginatorInfo.current_page,
        perPage: paginatorInfo.per_page,
        lastPage: paginatorInfo.last_page,
        hasMorePages: paginatorInfo.hasMorePages,
      },
    });
  }

  findOne(args: { id?: number; slug?: string; }): Promise<Category> {
    if (args.id) {
      return Promise.resolve(this.categories.find((p) => p.id === Number(args.id)));
    }
    return Promise.resolve(this.categories.find((p) => p.slug === args.slug));
  }

  update(id: number, data: Partial<Category>): Promise<Category> {
    const categoryIndex = this.categories.findIndex((p) => p.id === Number(id));
    this.categories[categoryIndex] = {
      ...this.categories[categoryIndex],
      ...data,
    };
    return Promise.resolve(this.categories[categoryIndex]);
  }

  delete(id: number): Promise<void> {
    this.categories = this.categories.filter((p) => p.id !== Number(id));
    return Promise.resolve();
  }
}
