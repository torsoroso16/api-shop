import { Inject, Injectable } from '@nestjs/common';
import { IAddressRepository } from 'src/core/repositories/i-address.repository';
import { CreateAddressInput } from '../dto/create-address.input';
import { UpdateAddressInput } from '../dto/update-address.input';

@Injectable()
export class AddressesService {
  constructor(
    @Inject('IAddressRepository')
    private readonly addressRepository: IAddressRepository,
  ) {}

  create(createAddressInput: CreateAddressInput) {
    return this.addressRepository.create(createAddressInput);
  }

  findAll() {
    return this.addressRepository.findAll();
  }

  findOne(id: number) {
    return this.addressRepository.findById(id);
  }

  update(id: number, updateAddressInput: UpdateAddressInput) {
    return this.addressRepository.update(id, updateAddressInput);
  }

  remove(id: number) {
    return this.addressRepository.delete(id);
  }
}
