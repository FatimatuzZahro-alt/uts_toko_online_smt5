import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity({name:'users'})
export class User{
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type:'varchar', length: 65})
    nama: string;

    @Column({type:'varchar', length: 65, unique: true})
    email: string;

    @Column({type:'varchar'})
    password: string;

    @Column({type:'varchar', length: 20, default: 'user'})
    role: string;

    @Column({type:'varchar', length: '65'})
    phone: string;

    @Column({type:'varchar'})
    alamat: string;

    @Column({type:'varchar', length: 65, nullable:true})
    foto: string;

    @Column({type:'boolean', default: true})
    isActive: boolean;

    @CreateDateColumn({name:'created_at'})
    createdAt: Date;

    @UpdateDateColumn({name:'updated_at'})
    updatedAt: Date;

    @DeleteDateColumn({name:'deleted_at', nullable:true})
    deletedAt: Date;
}