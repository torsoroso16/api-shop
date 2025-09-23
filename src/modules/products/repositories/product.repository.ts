import { Injectable } from '@nestjs/common';
import { IProductRepository } from 'src/core/repositories/i-product.repository';
import { Product } from 'src/core/entities/product.entity';
import { CategoryWiseProduct } from 'src/core/entities/category-wise-products.entity';
import { TopRatedProduct } from 'src/core/entities/top-rated-products.entity';
import { CategoryWiseProductSale } from 'src/core/entities/category-wise-products-sale.entity';
import { Paginator } from 'src/core/repositories/i-user.repository';
import { GetProductsArgs } from '../dto/get-products.args';
import { GetBestSellingProductsArgs } from '../dto/get-best-selling-product.args';
import { GetCategoryWiseProductsArgs } from '../dto/get-category-wise-product.args';
import { GetLowStockProductsArgs } from '../dto/get-low-stock-product.args';
import { GetTopRatedProductsArgs } from '../dto/get-top-rated-products.args';
import { GetCategoryWiseProductsSaleArgs } from '../dto/get-category-wise-product-sale.args';

@Injectable()
export class ProductRepository implements IProductRepository {
  create(data: Partial<Product>): Promise<Product> {
    throw new Error('Method not implemented.');
  }
  findAll(options: GetProductsArgs): Promise<Paginator<Product>> {
    throw new Error('Method not implemented.');
  }
  findOne(args: { id?: number; slug?: string; }): Promise<Product> {
    throw new Error('Method not implemented.');
  }
  findRelated(args: { id?: number; slug?: string; }): Promise<Product[]> {
    throw new Error('Method not implemented.');
  }
  findPopular(options: { limit: number; type_slug?: string; }): Promise<Product[]> {
    throw new Error('Method not implemented.');
  }
  findWishlist(options: { page: number; first: number; }): Promise<Paginator<Product>> {
    throw new Error('Method not implemented.');
  }
  isInWishlist(productId: number): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
  toggleWishlist(productId: number): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
  deleteWishlist(slug: string): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
  update(id: number, data: Partial<Product>): Promise<Product> {
    throw new Error('Method not implemented.');
  }
  delete(id: number): Promise<void> {
    throw new Error('Method not implemented.');
  }
  findBestSelling(options: GetBestSellingProductsArgs): Promise<Product[]> {
    throw new Error('Method not implemented.');
  }
  findCategoryWise(options: GetCategoryWiseProductsArgs): Promise<CategoryWiseProduct[]> {
    throw new Error('Method not implemented.');
  }
  findLowStock(options: GetLowStockProductsArgs): Promise<Product[]> {
    throw new Error('Method not implemented.');
  }
  findTopRated(options: GetTopRatedProductsArgs): Promise<TopRatedProduct[]> {
    throw new Error('Method not implemented.');
  }
  findCategoryWiseSale(options: GetCategoryWiseProductsSaleArgs): Promise<CategoryWiseProductSale[]> {
    throw new Error('Method not implemented.');
  }
  findStock(options: GetProductsArgs): Promise<Paginator<Product>> {
    throw new Error('Method not implemented.');
  }
  findDraft(options: GetProductsArgs): Promise<Paginator<Product>> {
    throw new Error('Method not implemented.');
  }
}
