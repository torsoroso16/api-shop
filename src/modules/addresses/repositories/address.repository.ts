import { Injectable } from '@nestjs/common';
import { IAddressRepository } from 'src/core/repositories/i-address.repository';
import { Address } from 'src/core/entities/address.entity';

@Injectable()
export class AddressRepository implements IAddressRepository {
  create(data: Partial<Address>): Promise<Address> {
    throw new Error('Method not implemented.');
  }
  findAll(): Promise<Address[]> {
    throw new Error('Method not implemented.');
  }
  findById(id: number): Promise<Address> {
    throw new Error('Method not implemented.');
  }
  update(id: number, data: Partial<Address>): Promise<Address> {
    throw new Error('Method not implemented.');
  }
  delete(id: number): Promise<void> {
    throw new Error('Method not implemented.');
  }
}
