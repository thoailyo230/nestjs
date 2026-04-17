import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { UserResponseDto } from './responses/user.response.dto';

@Injectable()
export class UsersOverviewService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

  async countUsers(): Promise<number> {
    return this.usersRepository.count();
  }

  async findRecent(limit = 5): Promise<UserResponseDto[]> {
    const safeLimit =
      Number.isNaN(limit) || limit < 1 ? 5 : Math.min(limit, 20);
    const users = await this.usersRepository.find({
      take: safeLimit,
      order: { createdAt: 'DESC' },
    });
    return users.map((item) => this.toUserResponse(item));
  }

  private toUserResponse(user: UserEntity): UserResponseDto {
    return {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
