import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn
} from 'typeorm'

export interface OrderInterface {
  id: number
  creator: string
  price: number
  product: string
  total: number
  createTime: Date
  updateTime: Date
}

@Entity({ database: 'example', name: 'orders' })
export default class Order {
  @PrimaryGeneratedColumn({ name: 'id', type: 'int', comment: 'PK,AutoIncrement' })
  id: number

  @Column({ name: 'creator', type: 'varchar', length: 100, comment: '建立者' })
  creator: string

  @Column({ name: 'price', type: 'decimal', precision: 10, scale: 2, comment: '價格' })
  price: number

  @Column({ name: 'product', type: 'varchar', length: 255, comment: '商品' })
  product: string

  @Column({ name: 'total', type: 'decimal', precision: 10, scale: 2, comment: '總計' })
  total: number

  @CreateDateColumn({ name: 'create_time', type: 'timestamp', comment: '建立時間' })
  createTime: Date

  @UpdateDateColumn({ name: 'update_time', type: 'timestamp', comment: '更新時間' })
  updateTime: Date
}
