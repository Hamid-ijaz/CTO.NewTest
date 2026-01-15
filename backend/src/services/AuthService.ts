import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { env } from '../config/env';
import { UserRepository } from '../repositories/UserRepository';
import { User } from '../entities/User';

export class AuthService {
  static async login(email: string, password: string) {
    const user = await UserRepository.findByEmailWithPassword(email);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    const token = this.generateToken(user);
    
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPassword } = user;
    
    return {
      token,
      user: userWithoutPassword,
    };
  }

  static generateToken(user: User) {
    return jwt.sign(
      { id: user.id, email: user.email, role: user.role?.name },
      env.jwt.secret,
      { expiresIn: env.jwt.expiresIn }
    );
  }

  static async register(userData: Partial<User>) {
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }
    const user = UserRepository.create(userData);
    return await UserRepository.save(user);
  }
}
