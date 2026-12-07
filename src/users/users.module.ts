import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from '../users/users.service.js';
import { UsersController } from './users.controller.js';
import { UserRole } from '../roles/entity/user-role.entity.js';
import { User } from './entitiy/user-entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([User, UserRole])], // <-- ini yang wajib ada
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService], // kalau dipakai module lain (mis. AuthModule)
})
export class UsersModule {}