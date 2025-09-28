import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AdminController } from './admin.controller';
import { JwtStrategy } from './jwt.strategy';
import { PermissionsService } from './permissions.service';
import { PermissionsGuard, ContextualPermissionsGuard } from './permissions.guard';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '24h' },
    }),
  ],
  providers: [
    AuthService, 
    JwtStrategy, 
    PermissionsService, 
    PermissionsGuard, 
    ContextualPermissionsGuard
  ],
  controllers: [AuthController, AdminController],
  exports: [AuthService, PermissionsService, PermissionsGuard, ContextualPermissionsGuard],
})
export class AuthModule {}
