import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { PermissionsService } from './permissions.service.js';
import { CreatePermissionDto } from './dto/create-permissions.js';
import { UpdatePermissionDto } from './dto/update-permissions.js';

// semua route di class ini diawali /permissions
@Controller('permissions')
export class PermissionsController {
  // service di-inject otomatis oleh NestJS
  constructor(private readonly permissionsService: PermissionsService) {}

  // POST /permissions -> buat baru
  // @Body() mengambil isi JSON dari request, lalu divalidasi sesuai DTO
  @Post()
  create(@Body() dto: CreatePermissionDto) {
    return this.permissionsService.create(dto);
  }

  // GET /permissions -> ambil semua
  @Get()
  findAll() {
    return this.permissionsService.findAll();
  }

  // GET /permissions/:id -> ambil satu
  // ParseUUIDPipe memastikan :id berformat UUID valid, kalau tidak otomatis error 400
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.permissionsService.findOne(id);
  }

  // PATCH /permissions/:id -> ubah sebagian data
  @Patch(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePermissionDto) {
    return this.permissionsService.update(id, dto);
  }

  // DELETE /permissions/:id -> hapus (soft delete)
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.permissionsService.remove(id);
  }
}