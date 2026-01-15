import { AppDataSource } from '../config/database';
import { Role } from '../entities/Role';

export const RoleRepository = AppDataSource.getRepository(Role).extend({
  findByName(name: string) {
    return this.findOne({ where: { name } });
  },
});
