import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { UsersService } from './users.service';
import { UserEntity } from './entities/user.entity';

describe('UsersService', () => {
  let service: UsersService;
  let usersRepository: jest.Mocked<Repository<UserEntity>>;

  const createMockRepository = (): Partial<
    jest.Mocked<Repository<UserEntity>>
  > => ({
    create: jest.fn(),
    save: jest.fn(),
    findAndCount: jest.fn(),
    findOneBy: jest.fn(),
    findOne: jest.fn(),
    count: jest.fn(),
    find: jest.fn(),
    delete: jest.fn(),
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: createMockRepository(),
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    usersRepository = module.get(getRepositoryToken(UserEntity));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return paginated users when findAll is called with valid page and limit', async () => {
    const createdAt = new Date('2026-04-17T00:00:00.000Z');
    const updatedAt = new Date('2026-04-17T01:00:00.000Z');

    usersRepository.findAndCount.mockResolvedValue([
      [
        {
          id: 2,
          email: 'user2@gmail.com',
          fullName: 'User Two',
          password: 'hashed-password',
          role: 'user',
          createdAt,
          updatedAt,
        } as UserEntity,
        {
          id: 1,
          email: 'user1@gmail.com',
          fullName: 'User One',
          password: 'hashed-password',
          role: 'admin',
          createdAt,
          updatedAt,
        } as UserEntity,
      ],
      12,
    ]);

    await expect(service.findAll(2, 5)).resolves.toEqual({
      items: [
        {
          id: 2,
          email: 'user2@gmail.com',
          fullName: 'User Two',
          role: 'user',
          createdAt,
          updatedAt,
        },
        {
          id: 1,
          email: 'user1@gmail.com',
          fullName: 'User One',
          role: 'admin',
          createdAt,
          updatedAt,
        },
      ],
      page: 2,
      limit: 5,
      total: 12,
    });

    expect(usersRepository.findAndCount).toHaveBeenCalledWith({
      skip: 5,
      take: 5,
      order: { id: 'DESC' },
    });
  });

  it('should fall back to safe pagination values when findAll receives invalid page and limit', async () => {
    usersRepository.findAndCount.mockResolvedValue([[], 0]);

    await expect(service.findAll(Number.NaN, 999)).resolves.toEqual({
      items: [],
      page: 1,
      limit: 100,
      total: 0,
    });

    expect(usersRepository.findAndCount).toHaveBeenCalledWith({
      skip: 0,
      take: 100,
      order: { id: 'DESC' },
    });
  });

  it('should return a user when findOne finds a match', async () => {
    const createdAt = new Date('2026-04-17T00:00:00.000Z');
    const updatedAt = new Date('2026-04-17T01:00:00.000Z');

    usersRepository.findOneBy.mockResolvedValue({
      id: 1,
      email: 'admin@gmail.com',
      fullName: 'Admin',
      password: 'hashed-password',
      role: 'admin',
      createdAt,
      updatedAt,
    } as UserEntity);

    await expect(service.findOne(1)).resolves.toEqual({
      id: 1,
      email: 'admin@gmail.com',
      fullName: 'Admin',
      role: 'admin',
      createdAt,
      updatedAt,
    });
    expect(usersRepository.findOneBy).toHaveBeenCalledWith({ id: 1 });
  });

  it('should throw NotFoundException when findOne does not find a user', async () => {
    usersRepository.findOneBy.mockResolvedValue(null);

    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    expect(usersRepository.findOneBy).toHaveBeenCalledWith({ id: 999 });
  });
});
