import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm'

@Entity({ database: 'example', name: 'organization' })
export default class Organization {
  @PrimaryGeneratedColumn({ name: 'id', type: 'int', comment: 'PK,AutoIncrement' })
  id: number

  @Column({ name: 'name', type: 'varchar', nullable: true, default: null, comment: '組織名稱' })
  name: string

  @Column({ name: 'enable', type: 'tinyint', default: 1, comment: '是否啟用(0:不啟用,1:啟用)' })
  enable: number

  @CreateDateColumn({ name: 'create_time', type: 'timestamp', comment: '建立時間' })
  createTime: Date

  @UpdateDateColumn({ name: 'update_time', type: 'timestamp', comment: '更新時間' })
  updateTime: Date
}
