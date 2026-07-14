import 'reflect-metadata'
import path from 'path'
import { DataSource } from 'typeorm'
import * as dotenv from 'dotenv'
dotenv.config()

const dbUser = process.env.DB_USERNAME as string
const dbHost = process.env.DB_HOST
const dbPassword = process.env.DB_PASSWORD
const dbTimeZone = process.env.DB_TIMEZONE
const dbPort = Number(process.env.DB_PORT || 3306)

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: dbHost,
  port: dbPort,
  username: dbUser,
  password: dbPassword,
  timezone: dbTimeZone,
  database: 'dmp_migration',
  entities: [
    path.join(__dirname, 'entity', '**', '*.ts'),
    path.join(__dirname, 'entity', '**', '*.js')
  ],
  migrations: [
    path.join(__dirname, 'migrations', '**', '*.ts'),
    path.join(__dirname, 'migrations', '**', '*.js')
  ],
  logging: true
})
