import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../role.enum';

export class LoginResponseDto {
  @ApiProperty({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })
  access_token: string;

  @ApiProperty({
    example: {
      id: 1,
      email: 'admin@gmail.com',
      fullName: 'Admin',
      role: 'admin',
    },
  })
  user: {
    id: number;
    email: string;
    fullName: string;
    role?: Role;
  };
}
