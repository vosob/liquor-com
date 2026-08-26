import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { hash, verify } from 'argon2';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import type { Response, Request } from 'express';

@Injectable()
export class AuthService {
  private readonly JWT_ACCESS_TOKEN_TTL = process.env.JWT_ACCESS_TOKEN_TTL;
  private readonly JWT_REFRESH_TOKEN_TTL = process.env.JWT_REFRESH_TOKEN_TTL;

  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {
    this.JWT_ACCESS_TOKEN_TTL = this.configService.getOrThrow<string>(
      'JWT_ACCESS_TOKEN_TTL',
    );
    this.JWT_REFRESH_TOKEN_TTL = this.configService.getOrThrow<string>(
      'JWT_REFRESH_TOKEN_TTL',
    );
  }

  async register(
    res: Response,
    dto: RegisterDto,
  ): Promise<{ accessToken: string }> {
    const { email, password } = dto;

    const existingUser = await this.prismaService.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const user = await this.prismaService.user.create({
      data: { email, password: await hash(password), role: 'USER' },
    });

    return this.auth(res, user.id);
  }

  async login(res: Response, dto: LoginDto): Promise<{ accessToken: string }> {
    const { email, password } = dto;

    const user = await this.prismaService.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const isPasswordValid = await verify(user.password, password);

    if (!isPasswordValid) {
      throw new NotFoundException('Invalid password');
    }

    return this.auth(res, user.id);
  }

  logout(res: Response) {
    this.setCookies(res, 'refreshToken', new Date(0));
    return { message: 'Logout successful' };
  }

  async validate(id: string) {
    const user = await this.prismaService.user.findUnique({
      where: { id },
      select: { id: true, email: true, role: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async refresh(req: Request, res: Response) {
    const rawRefreshToken: unknown = req.cookies['refreshToken'];

    if (typeof rawRefreshToken !== 'string') {
      throw new UnauthorizedException('Refresh token not found');
    }

    const refreshToken = rawRefreshToken;

    const payload: { id: string } =
      await this.jwtService.verifyAsync(refreshToken);

    if (payload) {
      const user = await this.prismaService.user.findUnique({
        where: { id: payload.id },
        select: { id: true },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      return this.auth(res, user.id);
    }
  }

  private auth(res: Response, id: string) {
    const { accessToken, refreshToken } = this.generateTokens(id);
    const refreshExpires = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7);
    this.setCookies(res, refreshToken, refreshExpires);
    return { accessToken };
  }

  private generateTokens(id: string) {
    const payload: { id: string } = { id };

    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.JWT_ACCESS_TOKEN_TTL as JwtSignOptions['expiresIn'],
    });

    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.JWT_REFRESH_TOKEN_TTL as JwtSignOptions['expiresIn'],
    });

    return { accessToken, refreshToken };
  }

  private setCookies(res: Response, value: string, expiresIn: Date) {
    res.cookie('refreshToken', value, {
      httpOnly: true,
      domain: 'localhost',
      // secure: true,
      sameSite: 'none',
      expires: expiresIn,
    });
  }
}
