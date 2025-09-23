import { Inject, Injectable } from '@nestjs/common';
import { IProductRepository } from 'src/core/repositories/i-product.repository';
import { CreateProductInput } from '../dto/create-product.input';
import { GetProductArgs } from '../dto/get-product.args';
import { GetProductsArgs, ProductPaginator } from '../dto/get-products.args';
import { UpdateProductInput } from '../dto/update-product.input';
import { GetPopularProductsArgs } from '../dto/get-popular-products.args';
import { GetWishlistProductsArgs } from '../dto/get-wishlist-products.args';
import { CreateWishlistInput } from '../dto/create-wishlist.input';
import { GetBestSellingProductsArgs } from '../dto/get-best-selling-product.args';
import { GetCategoryWiseProductsArgs } from '../dto/get-category-wise-product.args';
import { GetCategoryWiseProductsSaleArgs } from '../dto/get-category-wise-product-sale.args';
import { GetLowStockProductsArgs } from '../dto/get-low-stock-product.args';
import { GetTopRatedProductsArgs } from '../dto/get-top-rated-products.args';
import { Product } from 'src/core/entities/product.entity';
import { CategoryWiseProduct } from 'src/core/entities/category-wise-products.entity';
import { TopRatedProduct } from 'src/core/entities/top-rated-products.entity';
import { CategoryWiseProductSale } from 'src/core/entities/category-wise-products-sale.entity';

@Injectable()
export class ProductsService {
  constructor(
    @Inject('IProductRepository')
    private readonly productRepository: IProductRepository,
  ) {}

  create(createProductInput: CreateProductInput) {
    return this.productRepository.create(createProductInput);
  }

  getProducts(args: GetProductsArgs): Promise<ProductPaginator> {
    return this.productRepository.findAll(args);
  }

  getProduct(args: GetProductArgs): Promise<Product> {
    return this.productRepository.findOne(args);
  }

  getRelatedProducts(args: GetProductArgs): Promise<Product[]> {
    return this.productRepository.findRelated(args);
  }

  getPopularProducts(args: GetPopularProductsArgs): Promise<Product[]> {
    return this.productRepository.findPopular(args);
  }

  getWishlistProducts(args: GetWishlistProductsArgs): Promise<ProductPaginator> {
    return this.productRepository.findWishlist(args);
  }

  inWishlist(product_id: number) {
    return this.productRepository.isInWishlist(product_id);
  }

  toggleWishlist({ product_id }: CreateWishlistInput) {
    return this.productRepository.toggleWishlist(product_id);
  }

  deleteWishlist(slug: string) {
    return this.productRepository.deleteWishlist(slug);
  }

  update(id: number, updateProductInput: UpdateProductInput) {
    return this.productRepository.update(id, updateProductInput);
  }

  remove(id: number) {
    return this.productRepository.delete(id);
  }

  getBestSellingProduct(args: GetBestSellingProductsArgs) {
    return this.productRepository.findBestSelling(args);
  }
  getCategoryWiseProduct(args: GetCategoryWiseProductsArgs) {
    return this.productRepository.findCategoryWise(args);
  }
  getLowStockProducts(args: GetLowStockProductsArgs) {
    return this.productRepository.findLowStock(args);
  }
  getTopRatedProducts(args: GetTopRatedProductsArgs) {
    return this.productRepository.findTopRated(args);
  }
  getCategoryWiseProductSale(args: GetCategoryWiseProductsSaleArgs) {
    return this.productRepository.findCategoryWiseSale(args);
  }

  getProductsStock(args: GetProductsArgs): Promise<ProductPaginator> {
    return this.productRepository.findStock(args);
  }
  getProductsDraft(args: GetProductsArgs): Promise<ProductPaginator> {
    return this.productRepository.findDraft(args);
  }
}
