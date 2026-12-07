import { IsUUID } from 'class-validator';

// body untuk menambah role ke user
export class AssignRoleDto {
  @IsUUID() // harus berformat UUID valid
  roleId: string;
}