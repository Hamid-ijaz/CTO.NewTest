import bcrypt from 'bcrypt';
import { UserRepository } from '../repositories/UserRepository';
import { User } from '../entities/User';

export class UserService {
  static async getAllUsers() {
    return await UserRepository.find({ relations: ['role'] });
  }

  static async getUserById(id: string) {
    return await UserRepository.findOne({ where: { id }, relations: ['role'] });
  }

  static async createUser(userData: Partial<User>) {
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }
    const user = UserRepository.create(userData);
    return await UserRepository.save(user);
  }

  static async updateUser(id: string, userData: Partial<User>) {
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }
    await UserRepository.update(id, userData);
    return await this.getUserById(id);
  }

  static async deleteUser(id: string) {
    return await UserRepository.delete(id);
  }
}
