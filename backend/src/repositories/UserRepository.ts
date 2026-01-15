import { AppDataSource } from '../config/database';
import { User } from '../entities/User';

export const UserRepository = AppDataSource.getRepository(User).extend({
  findByEmail(email: string) {
    return this.findOne({ where: { email }, relations: ['role'] });
  },
  findByUsername(username: string) {
    return this.findOne({ where: { username }, relations: ['role'] });
  },
  findByIdWithPassword(id: string) {
    return this.createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.id = :id', { id })
      .leftJoinAndSelect('user.role', 'role')
      .getOne();
  },
  findByEmailWithPassword(email: string) {
    return this.createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .leftJoinAndSelect('user.role', 'role')
      .getOne();
  }
});
