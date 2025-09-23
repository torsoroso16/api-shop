import { Module } from '@nestjs/common';
import { UsersService } from './services/users.service';
import { UsersResolver } from './controllers/users.resolver';
import { UserRepository } from './repositories/user.repository';

@Module({
  providers: [
    UsersResolver,
    UsersService,
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
  ],
  exports: [UsersService],
})
export class UsersModule {}
