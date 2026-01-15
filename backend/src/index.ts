import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { AppDataSource } from './config/database';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import roleRoutes from './routes/roleRoutes';
import { RoleRepository } from './repositories/RoleRepository';
import { UserRepository } from './repositories/UserRepository';
import bcrypt from 'bcrypt';

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);

// Error Handler
app.use(errorHandler);

// Database connection and server start
AppDataSource.initialize()
  .then(async () => {
    console.log('Database connected successfully');

    // Seed data
    const roleCount = await RoleRepository.count();
    if (roleCount === 0) {
      console.log('Seeding initial data...');
      
      const adminRole = RoleRepository.create({
        name: 'Admin',
        description: 'Administrator with full access',
      });
      const userRole = RoleRepository.create({
        name: 'User',
        description: 'Regular user with limited access',
      });

      await RoleRepository.save([adminRole, userRole]);

      const hashedPassword = await bcrypt.hash('admin123', 10);
      const adminUser = UserRepository.create({
        email: 'admin@example.com',
        username: 'admin',
        password: hashedPassword,
        firstName: 'System',
        lastName: 'Admin',
        role: adminRole,
        isActive: true,
      });

      await UserRepository.save(adminUser);
      console.log('Seed data created successfully');
    }

    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  })
  .catch((error) => console.log('Error connecting to the database', error));
