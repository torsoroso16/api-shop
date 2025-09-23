import { Module } from '@nestjs/common';
import { ProductsService } from './services/products.service';
import { ProductsResolver } from './controllers/products.resolver';
import { ProductRepository } from './repositories/product.repository';

@Module({
  providers: [
    ProductsResolver,
    ProductsService,
    {
      provide: 'IProductRepository',
      useClass: ProductRepository,
    },
  ],
})
export class ProductsModule {}
