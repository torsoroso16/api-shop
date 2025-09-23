import { Module } from '@nestjs/common';
import { AuthorsService } from './services/authors.service';
import { AuthorsResolver } from './controllers/authors.resolver';
import { AuthorRepository } from './repositories/author.repository';

@Module({
  providers: [
    AuthorsResolver,
    AuthorsService,
    {
      provide: 'IAuthorRepository',
      useClass: AuthorRepository,
    },
  ],
})
export class AuthorsModule {}
