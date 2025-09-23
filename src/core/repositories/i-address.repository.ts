import { Address } from '../entities/address.entity';

export interface IAddressRepository {
  create(data: Partial<Address>): Promise<Address>;
  findAll(): Promise<Address[]>;
  findById(id: number): Promise<Address | null>;
  update(id: number, data: Partial<Address>): Promise<Address>;
  delete(id: number): Promise<void>;
}
