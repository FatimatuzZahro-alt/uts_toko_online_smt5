import { PartialType } from '@nestjs/mapped-types';
import { CreateRoleDto } from './create-roles.js';

export class UpdateRoleDto extends PartialType(CreateRoleDto) {}