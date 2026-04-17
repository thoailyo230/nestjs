import { Injectable } from '@nestjs/common';
import { UsersOverviewService } from '../users/users-overview.service';
import { DashboardResponseDto } from './responses/dashboard.response.dto';

@Injectable()
export class WebService {
  constructor(private readonly usersOverviewService: UsersOverviewService) {}

  async getDashboard(recent = 5): Promise<DashboardResponseDto> {
    const safeRecent =
      Number.isNaN(recent) || recent < 1 ? 5 : Math.min(recent, 20);

    const [totalUsers, recentUsers] = await Promise.all([
      this.usersOverviewService.countUsers(),
      this.usersOverviewService.findRecent(safeRecent),
    ]);

    return {
      stats: {
        totalUsers,
      },
      recentUsers,
      generatedAt: new Date().toISOString(),
    };
  }
}
