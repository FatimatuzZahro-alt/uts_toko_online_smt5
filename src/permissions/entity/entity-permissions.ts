import {
    Entity, PrimaryGeneratedColumn, Column, OneToMany,
    CreateDateColumn, UpdateDateColumn, DeleteDateColumn,
}from 'typeorm';

import type { Relation } from 'typeorm';
import { RolePermission } from './role-permission.entity.js';

@Entity('permissions')
export class Permission {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: "varchar", length: 100, unique: true })
    name: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    description: string;

    @Column({ type: "boolean", default: true })
    isActive: boolean;

    @CreateDateColumn({ name: "created_at" })
    createdAt: Date;

    @UpdateDateColumn({ name: "updated_at" })
    updatedAt: Date;

    @OneToMany(() => RolePermission, (rp) => rp.permission)
    rolePermissions: Relation<RolePermission[]>;

    @DeleteDateColumn({ name: "deleted_at", nullable: true })
    deletedAt: Date | null;
}
