import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { env } from './env';
import { User } from '../entities/User';
import { Role } from '../entities/Role';

export const AppDataSource = new DataSource({
  type: 'mssql',
  host: env.db.host,
  port: env.db.port,
  username: env.db.username,
  password: env.db.password,
  database: env.db.database,
  options: {
    encrypt: false, // For local SQLEXPRESS
    trustServerCertificate: true,
  },
  synchronize: true, // Use code-first approach to auto-generate tables
  logging: env.nodeEnv === 'development',
  entities: [User, Role],
  migrations: [],
  subscribers: [],
});
