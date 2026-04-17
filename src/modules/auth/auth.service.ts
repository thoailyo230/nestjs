import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersAuthService } from '../users/users-auth.service';
import { LoginDto } from './requests/login.request.dto';
import { LoginResponseDto } from './responses/login.response.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersAuthService: UsersAuthService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto): Promise<LoginResponseDto> {
    console.log('AuthService.login');

    const user = await this.usersAuthService.findAuthUserByEmail(loginDto.email);

    if (!user || !user.password) {
      throw new UnauthorizedException('Email or password is incorrect');
    }

    const isMatch = await bcrypt.compare(loginDto.password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Email or password is incorrect');
    }

    const role = user.role as import('./role.enum').Role | undefined;
    const payload = {
      sub: user.id,
      role,
    };

    return {
      access_token: await this.jwtService.signAsync(payload),
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        role,
      },
    };
  }

  async validateUserById(userId: number) {
    return this.usersAuthService.findAuthUserById(userId);
  }
}
