import { Injectable } from '@nestjs/common';
import { IAuthorRepository } from 'src/core/repositories/i-author.repository';
import { Author } from 'src/core/entities/author.entity';
import authorsJson from '../authors.json';
import { plainToClass } from 'class-transformer';
import { Paginator } from 'src/core/repositories/i-user.repository';
import { paginate } from 'src/common/pagination/paginate';
import Fuse from 'fuse.js';

const authors = plainToClass(Author, authorsJson);
const options = {
    keys: ['name', 'slug'],
    threshold: 0.3,
  };
const fuse = new Fuse(authors, options);

@Injectable()
export class AuthorRepository implements IAuthorRepository {
  private authors: Author[] = authors;

  create(data: Partial<Author>): Promise<Author> {
    const newAuthor = {
      id: this.authors.length + 1,
      ...data,
    };
    this.authors.push(newAuthor);
    return Promise.resolve(newAuthor);
  }

  findAll(options: { page: number; limit: number; text?: string; }): Promise<Paginator<Author>> {
    const { page, limit, text } = options;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    let data: Author[] = this.authors;
    if (text?.replace(/%/g, '')) {
      data = fuse.search(text)?.map(({ item }) => item);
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

  findOne(args: { id?: number; slug?: string; }): Promise<Author> {
    if (args.id) {
      return Promise.resolve(this.authors.find((p) => p.id === Number(args.id)));
    }
    return Promise.resolve(this.authors.find((p) => p.slug === args.slug));
  }

  update(id: number, data: Partial<Author>): Promise<Author> {
    const authorIndex = this.authors.findIndex((p) => p.id === Number(id));
    this.authors[authorIndex] = {
      ...this.authors[authorIndex],
      ...data,
    };
    return Promise.resolve(this.authors[authorIndex]);
  }

  delete(id: number): Promise<void> {
    this.authors = this.authors.filter((p) => p.id !== Number(id));
    return Promise.resolve();
  }

  findTop(limit: number): Promise<Author[]> {
    return Promise.resolve(this.authors.slice(0, limit));
  }
}
