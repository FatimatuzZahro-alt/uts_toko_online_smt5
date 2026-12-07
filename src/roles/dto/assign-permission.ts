import { IsUUID } from 'class-validator';

// body untuk menambah satu permission ke role
export class AssignPermissionDto {
  @IsUUID()
  permissionId: string;
}