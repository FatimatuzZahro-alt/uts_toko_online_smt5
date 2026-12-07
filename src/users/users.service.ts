import { 
  Injectable, 
  NotFoundException, 
} from '@nestjs/common'; 
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm'; 
import { User } from '../users/entitiy/user-entity.js'; 
import * as argon2 from 'argon2'; 

@Injectable() 
export class UsersService { 
  constructor( 
    @InjectRepository(User) 
    private readonly userRepository: Repository<User>, 
  ) {} 
 
  async create(data: { 
    name: string; 
    email: string; 
    password: string; 
  }) { 
    const passwordHash = await argon2.hash(data.password, { 
      type: argon2.argon2id, 
      memoryCost: 19456, 
      timeCost: 2, 
      parallelism: 1, 
    }); 
 
    const user = this.userRepository.create({ 
      name: data.name, 
      email: data.email, 
      password: passwordHash, 
    });

    return this.userRepository.save(user); 
} 
    async findByEmailWithPassword(email: string) { 
        return this.userRepository 
            .createQueryBuilder('user') 
            .addSelect('user.password') 
            .where('user.email = :email', { email }) 
            .getOne(); 
    } 
    async findById(id: string) { 
        const user = await this.userRepository.findOne({ 
            where: { id }, 
        }); 

        if (!user) { 
          throw new NotFoundException('User tidak ditemukan'); 
        } 
        
        return user; 
} 
    async findUserPermissions(userId: string) { 
      return this.userRepository 
        .createQueryBuilder('user') 
        .leftJoin('user.userRoles', 'userRole') 
        .leftJoin('userRole.role', 'role') 
        .leftJoin('role.rolePermissions', 'rolePermission') 
        .leftJoin('rolePermission.permission', 'permission') 
        .select([ 
          'user.id', 
          'role.id', 
          'role.name', 
          'permission.id', 
          'permission.action', 
          'permission.subject', 
          'permission.conditions', 
          'permission.inverted', 
        ]) 
        .where('user.id = :userId', { userId }) 
        .andWhere('user.isActive = true') 
        .andWhere('role.isActive = true') 
        .getOne(); 
} 
}
