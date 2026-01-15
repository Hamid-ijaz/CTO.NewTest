import { RoleRepository } from '../repositories/RoleRepository';
import { Role } from '../entities/Role';

export class RoleService {
  static async getAllRoles() {
    return await RoleRepository.find();
  }

  static async getRoleById(id: string) {
    return await RoleRepository.findOne({ where: { id } });
  }

  static async createRole(roleData: Partial<Role>) {
    const role = RoleRepository.create(roleData);
    return await RoleRepository.save(role);
  }

  static async updateRole(id: string, roleData: Partial<Role>) {
    await RoleRepository.update(id, roleData);
    return await this.getRoleById(id);
  }

  static async deleteRole(id: string) {
    return await RoleRepository.delete(id);
  }
}
