import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  CreateDateColumn, 
  UpdateDateColumn, 
  OneToMany, 
} from 'typeorm'; 
import { UserRole } from '../../roles/entity/user-role.entity.js'; 
 
@Entity('users') 
export class User { 
  @PrimaryGeneratedColumn('uuid') 
  id: string; 
 
  @Column({ length: 100 }) 
  name: string; 
 
  @Column({ unique: true, length: 150 }) 
  email: string; 
 
  // Hanya menyimpan password hash, bukan password asli. 
  @Column({ select: false }) 
  password: string; 
 
  @Column({ default: true }) 
  isActive: boolean; 
 
  @OneToMany(() => UserRole, (userRole) => userRole.user) 
  userRoles: UserRole[]; 
 
  @CreateDateColumn()

  createdAt: Date; 
@UpdateDateColumn() 
updatedAt: Date; 
} 