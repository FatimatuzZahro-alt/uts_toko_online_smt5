import { PartialType } from '@nestjs/mapped-types';
import { CreatePermissionDto } from './create-permissions.js';

// PartialType = salinan CreatePermissionDto, tapi semua field jadi opsional.
// Cocok untuk update: client cukup kirim field yang mau diubah saja.
export class UpdatePermissionDto extends PartialType(CreatePermissionDto) {}