import { Module } from '@nestjs/common';
import { AddressesService } from './services/addresses.service';
import { AddressesResolver } from './controllers/addresses.resolver';
import { AddressRepository } from './repositories/address.repository';

@Module({
  providers: [
    AddressesResolver,
    AddressesService,
    {
      provide: 'IAddressRepository',
      useClass: AddressRepository,
    },
  ],
})
export class AddressesModule {}
