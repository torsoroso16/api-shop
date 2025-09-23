import { Module } from '@nestjs/common';
import { CategoriesService } from './services/categories.service';
import { CategoriesResolver } from './controllers/categories.resolver';
import { CategoryRepository } from './repositories/category.repository';

@Module({
  providers: [
    CategoriesResolver,
    CategoriesService,
    {
      provide: 'ICategoryRepository',
      useClass: CategoryRepository,
    },
  ],
})
export class CategoriesModule {}
