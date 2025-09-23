import { InputType, PartialType } from '@nestjs/graphql';
import { BecomeSellerWithCommission } from 'src/core/entities/became-seller.entity';

@InputType()
export class BecomeSellerWithCommissionInput extends PartialType(
  BecomeSellerWithCommission,
) {}
