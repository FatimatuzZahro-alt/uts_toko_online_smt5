import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolesService } from './roles.service.js';
import { RolesController } from './roles.controller.js';
import { Role } from './entity/role.entity.js';
import { UserRole } from './entity/user-role.entity.js';
import { RolePermission } from '../permissions/entity/role-permission.entity.js';
import { Permission } from '../permissions/entity/entity-permissions.js';
import { User } from '../users/entity/user-entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Role, UserRole, RolePermission, Permission, User])],
  controllers: [RolesController],
  providers: [RolesService],
  exports: [RolesService],
})
export class RolesModule {}