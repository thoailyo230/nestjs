import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';

export const typeOrmConfigAsync: TypeOrmModuleAsyncOptions = {
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const dbPort = Number(configService.get<string>('DB_PORT', '5432'));

    return {
      type: 'postgres' as const,
      host: configService.get<string>('DB_HOST', 'localhost'),
      port: Number.isNaN(dbPort) ? 5432 : dbPort,
      username: configService.get<string>('DB_USER', 'postgres'),
      password: configService.get<string>('DB_PASS', 'Thoai123@@'),
      database: configService.get<string>('DB_NAME', 'nest_swagger_demo'),
      autoLoadEntities: true,
      synchronize: configService.get<string>('DB_SYNC', 'true') === 'true',
    };
  },
};
