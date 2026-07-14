import { AppDataSource } from '@database/index'
import User from '@database/entity/user'
import Organization from '@database/entity/organization'
import Order from '@database/entity/order'

export const UserRepo = AppDataSource.getRepository(User)
export const OrganizationRepo = AppDataSource.getRepository(Organization)
export const OrderRepo = AppDataSource.getRepository(Order)

export const EntityManager = AppDataSource.manager
