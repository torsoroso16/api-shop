import { Inject, Injectable } from '@nestjs/common';
import { IAttributeRepository } from 'src/core/repositories/i-attribute.repository';
import { CreateAttributeInput } from '../dto/create-attribute.input';
import { UpdateAttributeInput } from '../dto/update-attribute.input';
import { GetAttributeArgs } from '../dto/get-attribute.args';

@Injectable()
export class AttributesService {
  constructor(
    @Inject('IAttributeRepository')
    private readonly attributeRepository: IAttributeRepository,
  ) {}

  create(createAttributeInput: CreateAttributeInput) {
    return this.attributeRepository.create(createAttributeInput);
  }

  findAll() {
    return this.attributeRepository.findAll();
  }

  findOne({ id, slug }: GetAttributeArgs) {
    return this.attributeRepository.findOne({ id, slug });
  }

  update(id: number, updateAttributeInput: UpdateAttributeInput) {
    return this.attributeRepository.update(id, updateAttributeInput);
  }

  remove(id: number) {
    return this.attributeRepository.delete(id);
  }
}
