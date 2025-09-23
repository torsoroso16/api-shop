import { Attribute } from '../entities/attribute.entity';

export interface IAttributeRepository {
  create(data: Partial<Attribute>): Promise<Attribute>;
  findAll(): Promise<Attribute[]>;
  findOne(args: { id?: number; slug?: string }): Promise<Attribute | null>;
  update(id: number, data: Partial<Attribute>): Promise<Attribute>;
  delete(id: number): Promise<void>;
}
