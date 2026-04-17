import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesGuard } from '../../common/guards/roles.guard';
import { UsersController } from './users.controller';
import { UserEntity } from './entities/user.entity';
import { UsersAuthService } from './users-auth.service';
import { UsersOverviewService } from './users-overview.service';
import { UsersService } from './users.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UsersController],
  providers: [UsersService, UsersAuthService, UsersOverviewService, RolesGuard],
  exports: [UsersAuthService, UsersOverviewService, UsersService],
})
export class UsersModule {}
