import { InputType, PickType } from '@nestjs/graphql';
import { Address } from 'src/core/entities/address.entity';

@InputType()
export class CreateAddressInput extends PickType(Address, [
  'title',
  'type',
  'default',
  'customer',
  'address',
]) {}
