import { User } from '../entities/user.entity';

// This is not a Paginator from the DTO, but a generic one for the domain
export interface Paginator<T> {
  data: T[];
  paginatorInfo: {
    total: number;
    currentPage: number;
    perPage: number;
    lastPage: number;
    hasMorePages: boolean;
  };
}

export interface IUserRepository {
  create(data: Partial<User>): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findAll(options: { page: number; limit: number; text?: string }): Promise<Paginator<User>>;
  findById(id: number): Promise<User | null>;
  update(id: number, data: Partial<User>): Promise<User>;
  delete(id: number): Promise<void>;
  findAllStaffs(options: { page: number; limit: number }): Promise<Paginator<User>>;
  findAllWithPermission(options: { page: number; limit: number }): Promise<Paginator<User>>;
  makeAdmin(userId: number): Promise<boolean>;
  revokeAdmin(userId: number): Promise<boolean>;
  ban(id: number): Promise<User>;
  findAllForStoreNotice(): Promise<User[]>;
  me(): Promise<User>;
}
