import { Controller, DefaultValuePipe, Get, ParseIntPipe, Query } from '@nestjs/common';
import {
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { DashboardResponseDto } from './responses/dashboard.response.dto';
import { WebService } from './web.service';

@ApiTags('web')
@Controller('web')
export class WebController {
  constructor(private readonly webService: WebService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Dashboard aggregated data for web UI' })
  @ApiQuery({ name: 'recent', required: false, example: 5 })
  @ApiOkResponse({
    description: 'Dashboard payload',
    type: DashboardResponseDto,
  })
  getDashboard(
    @Query('recent', new DefaultValuePipe(5), ParseIntPipe) recent: number,
  ): Promise<DashboardResponseDto> {
    return this.webService.getDashboard(recent);
  }
}
