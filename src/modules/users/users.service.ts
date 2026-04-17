import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { CreateUserRequestDto } from './requests/create-user.request.dto';
import { UpdateUserRequestDto } from './requests/update-user.request.dto';
import { PaginatedUsersResponseDto } from './responses/paginated-users.response.dto';
import { UserResponseDto } from './responses/user.response.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersRepository: Repository<UserEntity>,
  ) {}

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

  async create(createUserDto: CreateUserRequestDto): Promise<UserResponseDto> {
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    const user = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });
    const savedUser = await this.usersRepository.save(user);
    return this.toUserResponse(savedUser);
  }

  async findAll(page = 1, limit = 10): Promise<PaginatedUsersResponseDto> {
    const safePage = Number.isNaN(page) || page < 1 ? 1 : page;
    const safeLimit =
      Number.isNaN(limit) || limit < 1 ? 10 : Math.min(limit, 100);
    const [items, total] = await this.usersRepository.findAndCount({
      skip: (safePage - 1) * safeLimit,
      take: safeLimit,
      order: { id: 'DESC' },
    });

    return {
      items: items.map((item) => this.toUserResponse(item)),
      page: safePage,
      limit: safeLimit,
      total,
    };
  }

  async findOne(id: number): Promise<UserResponseDto> {
    const user = await this.findUserEntityById(id);
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return this.toUserResponse(user);
  }

  private async findUserEntityById(id: number): Promise<UserEntity | null> {
    return this.usersRepository.findOneBy({ id });
  }

  async getMyProfile(userId: number): Promise<UserResponseDto> {
    console.log('UsersService.getMyProfile');
    return this.findOne(userId);
  }

  async update(
    id: number,
    updateUserDto: UpdateUserRequestDto,
  ): Promise<UserResponseDto> {
    const user = await this.findUserEntityById(id);
    if (!user) {
      throw new NotFoundException(`User ${id} not found`);
    }

    const updatedUser = Object.assign(user, updateUserDto);

    if (updateUserDto.password) {
      updatedUser.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    const savedUser = await this.usersRepository.save(updatedUser);
    return this.toUserResponse(savedUser);
  }

  async remove(id: number): Promise<{ message: string }> {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`User ${id} not found`);
    }
    return { message: `Deleted user ${id}` };
  }
}
