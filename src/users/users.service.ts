import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user-entity.js';
import { Role } from '../roles/entity/role.entity.js';
import { UserRole } from '../roles/entity/user-role.entity.js';

@Injectable()
export class UsersService {          
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,
  ) {}

    // ADD: memberi role ke user
    async assignRole(userId: string, roleId: string) {
    // pastikan user ada
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User tidak ditemukan');

    // pastikan role ada
    const role = await this.roleRepository.findOneBy({ id: roleId });
    if (!role) throw new NotFoundException('Role tidak ditemukan');

    // role yang dinonaktifkan tidak boleh diberikan
    if (!role.isActive) throw new BadRequestException('Role sedang tidak aktif');

    // cegah duplikat: pasangan (user_id, role_id) adalah primary key
    const exists = await this.userRoleRepository.findOneBy({ userId, roleId });
    if (exists) throw new ConflictException('User sudah memiliki role ini');

    // simpan ke tabel user_roles
    await this.userRoleRepository.save(
        this.userRoleRepository.create({ userId, roleId }),
    );

    return this.findRoles(userId); // kembalikan daftar role terbaru
    }

    // DELETE: mencabut role dari user
    async removeRole(userId: string, roleId: string) {
    const userRole = await this.userRoleRepository.findOneBy({ userId, roleId });
    if (!userRole) throw new NotFoundException('User tidak memiliki role ini');

    // hapus baris di user_roles (user dan role-nya sendiri tidak ikut terhapus)
    await this.userRoleRepository.remove(userRole);
    return { message: 'Role berhasil dicabut dari user' };
    }

    // READ: daftar role milik user
    async findRoles(userId: string) {
    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User tidak ditemukan');

    const userRoles = await this.userRoleRepository.find({
        where: { userId },
        relations: { role: true }, // ikut ambil data role-nya
    });

    // kirim data role-nya saja
    return userRoles.map((ur) => ur.role);

    }
}