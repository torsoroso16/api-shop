import { Inject, Injectable } from '@nestjs/common';
import { IAuthorRepository } from 'src/core/repositories/i-author.repository';
import { CreateAuthorInput } from '../dto/create-author.input';
import { UpdateAuthorInput } from '../dto/update-author.input';
import { GetAuthorArgs } from '../dto/get-author.args';
import { GetAuthorsArgs, AuthorPaginator } from '../dto/get-authors.args';
import { paginate } from 'src/common/pagination/paginate';
import { Author } from 'src/core/entities/author.entity';

@Injectable()
export class AuthorsService {
  constructor(
    @Inject('IAuthorRepository')
    private readonly authorRepository: IAuthorRepository,
  ) {}

  create(createAuthorInput: CreateAuthorInput) {
    return this.authorRepository.create(createAuthorInput);
  }

  async getAuthors({
    text,
    first,
    page,
  }: GetAuthorsArgs): Promise<AuthorPaginator> {
    const domainPaginator = await this.authorRepository.findAll({ limit: first, page, text });
    return {
      data: domainPaginator.data,
      paginatorInfo: paginate(domainPaginator.paginatorInfo.total, page, first, domainPaginator.data.length),
    };
  }

  getAuthor({ id, slug }: GetAuthorArgs): Promise<Author> {
    return this.authorRepository.findOne({ id, slug });
  }

  update(id: number, updateAuthorInput: UpdateAuthorInput) {
    return this.authorRepository.update(id, updateAuthorInput);
  }

  remove(id: number) {
    return this.authorRepository.delete(id);
  }

  async topAuthors(limit: number): Promise<Author[]> {
    return this.authorRepository.findTop(limit);
  }
}
