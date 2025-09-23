import { Injectable } from '@nestjs/common';
import { IAttributeRepository } from 'src/core/repositories/i-attribute.repository';
import { Attribute } from 'src/core/entities/attribute.entity';
import attributesJson from '../attributes.json';
import { plainToClass } from 'class-transformer';

const attributes = plainToClass(Attribute, attributesJson);

@Injectable()
export class AttributeRepository implements IAttributeRepository {
  private attributes: Attribute[] = attributes;

  create(data: Partial<Attribute>): Promise<Attribute> {
    const newAttribute = {
        id: this.attributes.length + 1,
        ...data,
    }
    this.attributes.push(newAttribute);
    return Promise.resolve(newAttribute);
  }

  findAll(): Promise<Attribute[]> {
    return Promise.resolve(this.attributes);
  }

  findOne(args: { id?: number; slug?: string; }): Promise<Attribute> {
    if (args.id) {
      return Promise.resolve(this.attributes.find((p) => p.id === Number(args.id)));
    }
    return Promise.resolve(this.attributes.find((p) => p.slug === args.slug));
  }

  update(id: number, data: Partial<Attribute>): Promise<Attribute> {
    const attributeIndex = this.attributes.findIndex((p) => p.id === Number(id));
    this.attributes[attributeIndex] = {
        ...this.attributes[attributeIndex],
        ...data,
    };
    return Promise.resolve(this.attributes[attributeIndex]);
  }

  delete(id: number): Promise<void> {
    this.attributes = this.attributes.filter((p) => p.id !== Number(id));
    return Promise.resolve();
  }
}
