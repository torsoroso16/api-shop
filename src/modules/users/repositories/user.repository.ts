import { Injectable } from '@nestjs/common';
import { IUserRepository, Paginator } from 'src/core/repositories/i-user.repository';
import { User } from 'src/core/entities/user.entity';
import usersJson from '../users.json';
import { plainToClass } from 'class-transformer';
import { paginate } from 'src/common/pagination/paginate';
import Fuse from 'fuse.js';
import { v4 as uuidv4 } from 'uuid';

const users = plainToClass(User, usersJson);
const options = {
  keys: ['name', 'type.slug', 'categories.slug', 'status'],
  threshold: 0.3,
};
const fuse = new Fuse(users, options);


@Injectable()
export class UserRepository implements IUserRepository {
  private users: User[] = users;

  create(data: Partial<User>): Promise<User> {
    const newUser: User = {
      ...users[0],
      id: uuidv4() as any,
      ...data,
      created_at: new Date(),
      updated_at: new Date(),
    };
    this.users.push(newUser);
    return Promise.resolve(newUser);
  }
  findByEmail(email: string): Promise<User> {
    return Promise.resolve(this.users.find((user) => user.email === email));
  }
  findAll(options: { page: number; limit: number; text?: string; }): Promise<Paginator<User>> {
    const { page, limit, text } = options;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    let data: User[] = this.users;
    if (text?.replace(/%/g, '')) {
      data = fuse.search(text)?.map(({ item }) => item);
    }
    const results = data.slice(startIndex, endIndex);
    const paginatorInfo = paginate(data.length, page, limit, results.length);
    return Promise.resolve({
        data: results,
        paginatorInfo: {
            total: paginatorInfo.total,
            currentPage: paginatorInfo.current_page,
            perPage: paginatorInfo.per_page,
            lastPage: paginatorInfo.last_page,
            hasMorePages: paginatorInfo.hasMorePages,
        }
    });
  }
  findById(id: number): Promise<User> {
    return Promise.resolve(this.users.find((user) => user.id === Number(id)));
  }
  update(id: number, data: Partial<User>): Promise<User> {
    const userIndex = this.users.findIndex((user) => user.id === Number(id));
    this.users[userIndex] = {
        ...this.users[userIndex],
        ...data,
    };
    return Promise.resolve(this.users[userIndex]);
  }
  delete(id: number): Promise<void> {
    this.users = this.users.filter((user) => user.id !== Number(id));
    return Promise.resolve();
  }
  findAllStaffs(options: { page: number; limit: number; }): Promise<Paginator<User>> {
    const { page, limit } = options;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    let data: User[] = this.users.filter((user) => user.shop_id);
    const results = data.slice(startIndex, endIndex);
    const paginatorInfo = paginate(data.length, page, limit, results.length);
    return Promise.resolve({
        data: results,
        paginatorInfo: {
            total: paginatorInfo.total,
            currentPage: paginatorInfo.current_page,
            perPage: paginatorInfo.per_page,
            lastPage: paginatorInfo.last_page,
            hasMorePages: paginatorInfo.hasMorePages,
        }
    });
  }
  findAllWithPermission(options: { page: number; limit: number; }): Promise<Paginator<User>> {
    const { page, limit } = options;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    let data: User[] = this.users;
    const results = data.slice(startIndex, endIndex);
    const paginatorInfo = paginate(data.length, page, limit, results.length);
    return Promise.resolve({
        data: results,
        paginatorInfo: {
            total: paginatorInfo.total,
            currentPage: paginatorInfo.current_page,
            perPage: paginatorInfo.per_page,
            lastPage: paginatorInfo.last_page,
            hasMorePages: paginatorInfo.hasMorePages,
        }
    });
  }
  makeAdmin(userId: number): Promise<boolean> {
    // Not implemented
    return Promise.resolve(true);
  }
  revokeAdmin(userId: number): Promise<boolean> {
    // Not implemented
    return Promise.resolve(true);
  }
  ban(id: number): Promise<User> {
    const user = this.users.find((u) => u.id === Number(id));
    user.is_active = false;
    return Promise.resolve(user);
  }
  findAllForStoreNotice(): Promise<User[]> {
    return Promise.resolve(this.users);
  }
  me(): Promise<User> {
    return Promise.resolve(this.users[0]);
  }
}
