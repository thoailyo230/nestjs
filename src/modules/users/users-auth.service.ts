import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { UserAuthData } from './interfaces/user-auth-data.interface';

@Injectable()
export class UsersAuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

  async findAuthUserById(id: number): Promise<UserAuthData | null> {
    const user = await this.usersRepository.findOneBy({ id });
    return user ? this.toAuthUser(user) : null;
  }

  async findAuthUserByEmail(email: string): Promise<UserAuthData | null> {
    const user = await this.usersRepository.findOne({ where: { email } });
    return user ? this.toAuthUser(user) : null;
  }

  private toAuthUser(user: UserEntity): UserAuthData {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      password: user.password,
      role: user.role,
    };
  }
}
