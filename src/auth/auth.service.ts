import {
  ConflictException,
  HttpException,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { BusinessesService } from '../businesses/businesses.service.js';
import { Role } from '../users/entity/role.enum.js';
import { SafeUser, UsersService } from '../users/users.service.js';
import { AuthResponse, AuthUser, JwtPayload } from './auth.types.js';
import { LoginDto } from './dto/login.dto.js';
import { SignupDto } from './dto/signup.dto.js';

@Injectable()
export class AuthService {
  private readonly invalidCredentialsMessage = 'Invalid email or password';

  constructor(
    private readonly usersService: UsersService,
    private readonly businessesService: BusinessesService,
    private readonly jwtService: JwtService,
  ) {}

  async signup(dto: SignupDto): Promise<AuthResponse> {
    const email = dto.email.trim().toLowerCase();

    if (await this.usersService.existsByEmail(email)) {
      throw new ConflictException('Email already in use');
    }

    const business = await this.businessesService.create(dto.business_name);

    try {
      const hashedPassword = await bcrypt.hash(dto.password, 10);
      const user = await this.usersService.create({
        business_id: business._id,
        name: dto.name,
        email,
        password: hashedPassword,
        role: Role.ADMIN,
      });
      return this.buildAuthResponse(user);
    } catch (error) {
      await this.businessesService.remove(business._id.toString());

      if (this.isDuplicateEmailError(error)) {
        throw new ConflictException('Email already in use');
      }
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException('Could not create account');
    }
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const email = dto.email.trim().toLowerCase();
    const user = await this.usersService.findByEmailWithPassword(email);

    if (!user || !user.is_active) {
      throw new UnauthorizedException(this.invalidCredentialsMessage);
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.password);
    if (!passwordMatches) {
      throw new UnauthorizedException(this.invalidCredentialsMessage);
    }

    return this.buildAuthResponse({
      id: user._id.toString(),
      business_id: user.business_id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      is_active: user.is_active,
      createdAt: user.get('createdAt') as Date | undefined,
      updatedAt: user.get('updatedAt') as Date | undefined,
    });
  }

  async me(userId: string): Promise<AuthUser> {
    const user = await this.usersService.findById(userId);
    if (!user || !user.is_active) {
      throw new UnauthorizedException('User not found or inactive');
    }
    return {
      id: user.id,
      business_id: user.business_id,
      name: user.name,
      email: user.email,
      role: user.role,
    };
  }

  private async buildAuthResponse(user: SafeUser): Promise<AuthResponse> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      business_id: user.business_id,
      role: user.role,
    };

    const access_token = await this.jwtService.signAsync(payload);
    return {
      access_token,
      user: {
        id: user.id,
        business_id: user.business_id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  private isDuplicateEmailError(error: unknown): boolean {
    if (typeof error !== 'object' || error === null) {
      return false;
    }
    const maybe = error as { code?: number; keyPattern?: Record<string, unknown> };
    return maybe.code === 11000 && !!maybe.keyPattern?.email;
  }
}
