import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDto } from '../../users/responses/user.response.dto';

class DashboardStatsDto {
  @ApiProperty({ example: 12 })
  totalUsers: number;
}

export class DashboardResponseDto {
  @ApiProperty({ type: DashboardStatsDto })
  stats: DashboardStatsDto;

  @ApiProperty({ type: UserResponseDto, isArray: true })
  recentUsers: UserResponseDto[];

  @ApiProperty({ example: '2026-04-15T12:00:00.000Z' })
  generatedAt: string;
}
