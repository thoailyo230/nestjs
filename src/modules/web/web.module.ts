import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { WebController } from './web.controller';
import { WebService } from './web.service';

@Module({
  imports: [UsersModule],
  controllers: [WebController],
  providers: [WebService],
})
export class WebModule {}
