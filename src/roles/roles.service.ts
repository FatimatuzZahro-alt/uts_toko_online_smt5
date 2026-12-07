import { ConflictException, Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Role } from './entity/role.entity.js';
import { RolePermission } from '../permissions/entity/role-permission.entity.js';
import { Permission } from '../permissions/entity/entity-permissions.js';
import { CreateRoleDto } from './dto/create-roles.js';
import { UpdateRoleDto } from './dto/update-roles.js';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(RolePermission)
    private readonly rolePermissionRepository: Repository<RolePermission>,
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>,
  ) {}

  async create(dto: CreateRoleDto): Promise<Role> {
    const exists = await this.roleRepository.findOneBy({ name: dto.name });
    if (exists) throw new ConflictException('Nama role sudah dipakai');
    return this.roleRepository.save(this.roleRepository.create(dto));
  }

  findAll(): Promise<Role[]> {
    return this.roleRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string): Promise<Role> {
    const role = await this.roleRepository.findOne({
      where: { id },
      relations: { rolePermissions: { permission: true } },
    });
    if (!role) throw new NotFoundException('Role tidak ditemukan');
    return role;
  }

  async update(id: string, dto: UpdateRoleDto): Promise<Role> {
    const role = await this.findOne(id);
    if (dto.name && dto.name !== role.name) {
      const exists = await this.roleRepository.findOneBy({ name: dto.name });
      if (exists) throw new ConflictException('Nama role sudah dipakai');
    }
    Object.assign(role, dto);
    return this.roleRepository.save(role);
  }

  async remove(id: string): Promise<{ message: string }> {
    const role = await this.findOne(id);
    await this.roleRepository.remove(role);
    return { message: 'Role berhasil dihapus' };
  }

  // mengganti seluruh permission milik sebuah role
  async assignPermissions(id: string, permissionIds: string[]): Promise<Role> {
    await this.findOne(id);

    const permissions = await this.permissionRepository.findBy({
      id: In(permissionIds),
    });
    if (permissions.length !== new Set(permissionIds).size) {
      throw new BadRequestException('Ada permission yang tidak ditemukan');
    }

    await this.rolePermissionRepository.delete({ roleId: id });
    await this.rolePermissionRepository.save(
      permissions.map((p) =>
        this.rolePermissionRepository.create({ roleId: id, permissionId: p.id }),
      ),
    );
    return this.findOne(id);
  }
}