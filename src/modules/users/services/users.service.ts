import { Inject, Injectable } from '@nestjs/common';
import {
  AuthResponse,
  ChangePasswordInput,
  ForgetPasswordInput,
  LoginInput,
  PasswordChangeResponse,
  RegisterInput,
  ResetPasswordInput,
  VerifyForgetPasswordTokenInput,
} from '../dto/create-user.input';
import { UpdateUserInput } from '../dto/update-user.input';
import { GetUserArgs } from '../dto/get-user.args';
import { GetUsersArgs, UserPaginator } from '../dto/get-users.args';
import { MakeOrRevokeAdminInput } from '../dto/make-revoke-admin.input';
import { GetUserPermissionArgs } from '../dto/get-user-permission-.args';
import { GetMyStaffsArgs } from '../dto/get-my-staffs.args';
import { IUserRepository } from 'src/core/repositories/i-user.repository';
import { User } from 'src/core/entities/user.entity';
import { paginate } from 'src/common/pagination/paginate';

@Injectable()
export class UsersService {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async register(createUserInput: RegisterInput): Promise<AuthResponse> {
    const user = await this.userRepository.create(createUserInput);
    // TODO: JWT token generation and permissions logic should be in a use case
    return {
      token: 'jwt token',
      permissions: ['super_admin', 'customer'],
    };
  }

  async getStoreNoticeReceiver(type: string): Promise<User[]> {
    return this.userRepository.findAllForStoreNotice();
  }

  async login(loginInput: LoginInput): Promise<AuthResponse> {
    const user = await this.userRepository.findByEmail(loginInput.email);
    if (user) {
      const permissions = [...user.permissions].map((p) => p.name);
      return {
        token: 'jwt token',
        permissions,
        role: 'super_admin',
      };
    }
    // TODO: This should throw an error
    return {
      token: 'jwt token',
      permissions: ['super_admin', 'customer'],
      role: 'super_admin',
    };
  }

  async changePassword(
    changePasswordInput: ChangePasswordInput,
  ): Promise<PasswordChangeResponse> {
    // This should be a use case
    return {
      success: true,
      message: 'Password change successful',
    };
  }

  async forgetPassword(
    forgetPasswordInput: ForgetPasswordInput,
  ): Promise<PasswordChangeResponse> {
    // This should be a use case
    return {
      success: true,
      message: 'Password change successful',
    };
  }

  async verifyForgetPasswordToken(
    verifyForgetPasswordTokenInput: VerifyForgetPasswordTokenInput,
  ): Promise<PasswordChangeResponse> {
    // This should be a use case
    return {
      success: true,
      message: 'Password change successful',
    };
  }

  async resetPassword(
    resetPasswordInput: ResetPasswordInput,
  ): Promise<PasswordChangeResponse> {
    // This should be a use case
    return {
      success: true,
      message: 'Password change successful',
    };
  }

  async getUsers({ text, first, page }: GetUsersArgs): Promise<UserPaginator> {
    const domainPaginator = await this.userRepository.findAll({ limit: first, page, text });
    return {
      data: domainPaginator.data,
      paginatorInfo: paginate(domainPaginator.paginatorInfo.total, page, first, domainPaginator.data.length),
    };
  }

  async getUserPermission({  first, page }: GetUserPermissionArgs): Promise<UserPaginator> {
    const domainPaginator = await this.userRepository.findAllWithPermission({ limit: first, page });
    return {
      data: domainPaginator.data,
      paginatorInfo: paginate(domainPaginator.paginatorInfo.total, page, first, domainPaginator.data.length),
    };
  }

  public async getUser(getUserArgs: GetUserArgs): Promise<User> {
    return this.userRepository.findById(Number(getUserArgs.id));
  }

  async me(): Promise<User> {
    return this.userRepository.me();
  }

  async updateUser(id: number, updateUserInput: UpdateUserInput): Promise<User> {
    return this.userRepository.update(id, updateUserInput);
  }

  async remove(id: number): Promise<void> {
    return this.userRepository.delete(id);
  }

  async makeOrRevokeAdmin({ user_id }: MakeOrRevokeAdminInput): Promise<boolean> {
    // This logic should be in a use case
    // For now, let's assume we are making admin
    return this.userRepository.makeAdmin(user_id);
  }

  async subscribeToNewsletter(email: string): Promise<boolean> {
    // This should be a use case
    return true;
  }

  async banUser(id: number): Promise<User> {
    return this.userRepository.ban(id);
  }

  async getMyStaffs({  first, page }: GetMyStaffsArgs): Promise<UserPaginator> {
    const domainPaginator = await this.userRepository.findAllStaffs({ limit: first, page });
    return {
      data: domainPaginator.data,
      paginatorInfo: paginate(domainPaginator.paginatorInfo.total, page, first, domainPaginator.data.length),
    };
  }
  async licenseKeyValidation(license_key: string): Promise<boolean> {
    // This should be a use case
    return true;
  }
}
