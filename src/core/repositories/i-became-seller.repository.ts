import { BecomeSellerWithCommission } from '../entities/became-seller.entity';

export interface IBecameSellerRepository {
  find(): Promise<BecomeSellerWithCommission>;
  update(data: Partial<BecomeSellerWithCommission>): Promise<BecomeSellerWithCommission>;
}
