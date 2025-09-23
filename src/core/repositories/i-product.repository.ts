import { Product } from '../entities/product.entity';
import { CategoryWiseProduct } from '../entities/category-wise-products.entity';
import { TopRatedProduct } from '../entities/top-rated-products.entity';
import { CategoryWiseProductSale } from '../entities/category-wise-products-sale.entity';
import { Paginator } from './i-user.repository';
import {
  GetProductsArgs,
} from 'src/modules/products/dto/get-products.args';
import { GetBestSellingProductsArgs } from 'src/modules/products/dto/get-best-selling-product.args';
import { GetCategoryWiseProductsArgs } from 'src/modules/products/dto/get-category-wise-product.args';
import { GetLowStockProductsArgs } from 'src/modules/products/dto/get-low-stock-product.args';
import { GetTopRatedProductsArgs } from 'src/modules/products/dto/get-top-rated-products.args';
import { GetCategoryWiseProductsSaleArgs } from 'src/modules/products/dto/get-category-wise-product-sale.args';

export interface IProductRepository {
  create(data: Partial<Product>): Promise<Product>;
  findAll(options: GetProductsArgs): Promise<Paginator<Product>>;
  findOne(args: { id?: number; slug?: string }): Promise<Product | null>;
  findRelated(args: { id?: number; slug?: string }): Promise<Product[]>;
  findPopular(options: { limit: number; type_slug?: string }): Promise<Product[]>;
  findWishlist(options: { page: number; first: number }): Promise<Paginator<Product>>;
  isInWishlist(productId: number): Promise<boolean>;
  toggleWishlist(productId: number): Promise<boolean>;
  deleteWishlist(slug: string): Promise<boolean>;
  update(id: number, data: Partial<Product>): Promise<Product>;
  delete(id: number): Promise<void>;
  findBestSelling(options: GetBestSellingProductsArgs): Promise<Product[]>;
  findCategoryWise(options: GetCategoryWiseProductsArgs): Promise<CategoryWiseProduct[]>;
  findLowStock(options: GetLowStockProductsArgs): Promise<Product[]>;
  findTopRated(options: GetTopRatedProductsArgs): Promise<TopRatedProduct[]>;
  findCategoryWiseSale(options: GetCategoryWiseProductsSaleArgs): Promise<CategoryWiseProductSale[]>;
  findStock(options: GetProductsArgs): Promise<Paginator<Product>>;
  findDraft(options: GetProductsArgs): Promise<Paginator<Product>>;
}
