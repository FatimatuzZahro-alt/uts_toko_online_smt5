import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entity/entity-permissions.js';
import { CreatePermissionDto } from './dto/create-permissions.js';
import { UpdatePermissionDto } from './dto/update-permissions.js';

@Injectable() // menandai class ini bisa di-inject ke class lain (dependency injection)
export class PermissionsService {
  constructor(
    // NestJS otomatis menyuntikkan repository untuk tabel "permissions".
    // Repository = objek untuk query tabel (find, save, delete, dst.)
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  // CREATE: membuat permission baru
  async create(dto: CreatePermissionDto): Promise<Permission> {
    // cek dulu apakah nama sudah dipakai (kolom name bersifat unique)
    const exists = await this.permissionRepository.findOneBy({ name: dto.name });
    if (exists) throw new ConflictException('Nama permission sudah dipakai'); // HTTP 409

    // create() membuat objek entity (belum masuk database)
    // save() menyimpannya ke database dan mengembalikan data hasilnya
    return this.permissionRepository.save(this.permissionRepository.create(dto));
  }

  // READ (semua): mengambil seluruh permission, diurutkan A-Z berdasarkan nama
  findAll(): Promise<Permission[]> {
    return this.permissionRepository.find({ order: { name: 'ASC' } });
  }

  // READ (satu): mengambil permission berdasarkan id
  async findOne(id: string): Promise<Permission> {
    const permission = await this.permissionRepository.findOneBy({ id });
    // kalau tidak ada, lempar error 404
    if (!permission) throw new NotFoundException('Permission tidak ditemukan');
    return permission;
  }

  // UPDATE: mengubah permission
  async update(id: string, dto: UpdatePermissionDto): Promise<Permission> {
    // findOne sekaligus memastikan datanya ada (kalau tidak, otomatis 404)
    const permission = await this.findOne(id);

    // kalau nama diganti, pastikan nama baru belum dipakai permission lain
    if (dto.name && dto.name !== permission.name) {
      const exists = await this.permissionRepository.findOneBy({ name: dto.name });
      if (exists) throw new ConflictException('Nama permission sudah dipakai');
    }

    // Object.assign menimpa field lama dengan field baru dari dto
    Object.assign(permission, dto);
    return this.permissionRepository.save(permission);
  }

  // DELETE: soft delete = hanya mengisi kolom deleted_at, data tidak benar-benar hilang.
  // Query find/findOne otomatis menyembunyikan data yang sudah di-soft-delete.
  async remove(id: string): Promise<{ message: string }> {
    await this.findOne(id); // pastikan datanya ada
    await this.permissionRepository.softDelete(id);
    return { message: 'Permission berhasil dihapus' };
  }
}