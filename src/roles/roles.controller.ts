import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Put } from '@nestjs/common';
import { RolesService } from './roles.service.js';
import { CreateRoleDto } from './dto/create-roles.js';
import { UpdateRoleDto } from './dto/update-roles.js';
import { AssignPermissionDto } from './dto/assign-permission.js';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  create(@Body() dto: CreateRoleDto) {
    return this.rolesService.create(dto);
  }

  @Get()
  findAll() {
    return this.rolesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.rolesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateRoleDto) {
    return this.rolesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.rolesService.remove(id);
  }

  @Put(':id/permissions')
  assignPermissions(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: AssignPermissionDto,
  ) {
    return this.rolesService.assignPermissions(id, [dto.permissionId]);
  }

  // POST /roles/:roleId/permissions
  @Post(':roleId/permissions')
  addPermission(
    @Param('roleId', ParseUUIDPipe) roleId: string,
    @Body() dto: AssignPermissionDto,
  ) {
    return this.rolesService.addPermission(roleId, dto.permissionId);
  }

  // DELETE /roles/:roleId/permissions/:permissionId
  @Delete(':roleId/permissions/:permissionId')
  removePermission(
    @Param('roleId', ParseUUIDPipe) roleId: string,
    @Param('permissionId', ParseUUIDPipe) permissionId: string,
  ) {
    return this.rolesService.removePermission(roleId, permissionId);
  }

  // GET /roles/:roleId/permissions
  @Get(':roleId/permissions')
  findPermissions(@Param('roleId', ParseUUIDPipe) roleId: string) {
    return this.rolesService.findPermissions(roleId);
  }
}