import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtGuard } from '../guards/auth.guard';

export function AuthDecorator() {
  return applyDecorators(UseGuards(JwtGuard));
}
