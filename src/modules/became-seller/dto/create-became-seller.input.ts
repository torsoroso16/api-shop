import { InputType, OmitType } from '@nestjs/graphql';
import { BecomeSellerWithCommission } from 'src/core/entities/became-seller.entity';

@InputType()
export class CreateBecomeSellerInput extends OmitType(
  BecomeSellerWithCommission,
  [],
) {}
