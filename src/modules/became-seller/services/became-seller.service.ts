import { Inject, Injectable } from '@nestjs/common';
import { IBecameSellerRepository } from 'src/core/repositories/i-became-seller.repository';
import { BecomeSellerWithCommissionInput } from '../dto/update-became-seller.input';

@Injectable()
export class BecameSellerService {
  constructor(
    @Inject('IBecameSellerRepository')
    private readonly becameSellerRepository: IBecameSellerRepository,
  ) {}

  getBecameSeller() {
    return this.becameSellerRepository.find();
  }

  updateBecomeSeller(
    becomeSellerWithCommissionInput: BecomeSellerWithCommissionInput,
  ) {
    return this.becameSellerRepository.update(becomeSellerWithCommissionInput);
  }
}
