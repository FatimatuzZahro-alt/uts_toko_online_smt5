import { Module } from '@nestjs/common'; 
import { TypeOrmModule } from '@nestjs/typeorm'; 

import { Permission } from './entity/permission.entity.js'; 
import { RolePermission } from './entity/role-permission.entity.js'; 

import { PermissionsService } from '../permissions/permissions.service.js'; 
import { PermissionsController } from '../permissions/permissions.controller.js'; 

@Module({ 
  imports: [ 
    TypeOrmModule.forFeature([ 
      Permission, 
      RolePermission, 
    ]), 
  ], 
  providers: [PermissionsService], 
  controllers: [PermissionsController], 
  exports: [PermissionsService], 
}) 
export class PermissionsModule {} 