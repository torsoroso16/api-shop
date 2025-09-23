import { Module } from '@nestjs/common';
import { BecameSellerResolver } from './controllers/became-seller.resolver';
import { BecameSellerService } from './services/became-seller.service';
import { BecameSellerRepository } from './repositories/became-seller.repository';

@Module({
  providers: [
    BecameSellerResolver,
    BecameSellerService,
    {
      provide: 'IBecameSellerRepository',
      useClass: BecameSellerRepository,
    },
  ],
})
export class BecameSellerModule {}
