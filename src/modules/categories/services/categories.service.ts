import { Inject, Injectable } from '@nestjs/common';
import { ICategoryRepository } from 'src/core/repositories/i-category.repository';
import { CreateCategoryInput } from '../dto/create-category.input';
import { UpdateCategoryInput } from '../dto/update-category.input';
import { GetCategoriesArgs } from '../dto/get-categories.args';
import { GetCategoryArgs } from '../dto/get-category.args';
import { paginate } from 'src/common/pagination/paginate';

@Injectable()
export class CategoriesService {
  constructor(
    @Inject('ICategoryRepository')
    private readonly categoryRepository: ICategoryRepository,
  ) {}

  create(createCategoryInput: CreateCategoryInput) {
    return this.categoryRepository.create(createCategoryInput);
  }

  async getCategories({ text, first, page, hasType, parent }: GetCategoriesArgs) {
    const domainPaginator = await this.categoryRepository.findAll({
      limit: first,
      page,
      text,
      hasType,
      parent,
    });
    return {
      data: domainPaginator.data,
      paginatorInfo: paginate(
        domainPaginator.paginatorInfo.total,
        page,
        first,
        domainPaginator.data.length,
      ),
    };
  }

  getCategory({ id, slug }: GetCategoryArgs) {
    return this.categoryRepository.findOne({ id, slug });
  }

  update(id: number, updateCategoryInput: UpdateCategoryInput) {
    return this.categoryRepository.update(id, updateCategoryInput);
  }

  remove(id: number) {
    return this.categoryRepository.delete(id);
  }
}
