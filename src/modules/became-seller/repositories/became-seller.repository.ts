import { Injectable } from '@nestjs/common';
import { IBecameSellerRepository } from 'src/core/repositories/i-became-seller.repository';
import { BecomeSellerWithCommission } from 'src/core/entities/became-seller.entity';
import becomeSellerJson from '../become-seller.json';
import { plainToClass } from 'class-transformer';

const becameSeller = plainToClass(BecomeSellerWithCommission, becomeSellerJson);

@Injectable()
export class BecameSellerRepository implements IBecameSellerRepository {
  private becameSeller: BecomeSellerWithCommission = becameSeller;

  find(): Promise<BecomeSellerWithCommission> {
    return Promise.resolve(this.becameSeller);
  }

  update(data: Partial<BecomeSellerWithCommission>): Promise<BecomeSellerWithCommission> {
    this.becameSeller = {
      ...this.becameSeller,
      ...data,
    };
    return Promise.resolve(this.becameSeller);
  }
}
