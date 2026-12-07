import { Module } from '@nestjs/common';
import { PermissionsController } from './permissions.controller.js';
import { PermissionsService } from './permissions.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from './entity/entity-permissions.js';
import { RolePermission } from './entity/role-permission.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Permission, RolePermission])],
  controllers: [PermissionsController], // yang menangani request HTTP
  providers: [PermissionsService], // yang berisi logika
  exports: [PermissionsService] // supaya bisa dipakai module lain
})
export class PermissionsModule {}
