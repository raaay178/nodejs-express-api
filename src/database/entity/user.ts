import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm'
import Organization from '@database/entity/organization'

export interface UserInterface {
  id: number
  name: string
  password: string
  email: string
  orgId: number
  enable: number
  createTime: Date
  updateTime: Date
}

@Entity({ database: 'example', name: 'user' })
export default class User {
  @PrimaryGeneratedColumn({ name: 'id', type: 'int', comment: 'PK,AutoIncrement' })
  id: number

  @Column({
    name: 'name',
    type: 'varchar',
    length: 30,
    comment: '登入帳號,用戶名稱[a-zA-Z0-9]'
  })
  userName: string

  @Column({ name: 'password', type: 'varchar', nullable: true, default: null, comment: '登入密碼' })
  password: string

  @Column({
    name: 'email',
    type: 'varchar',
    length: 60,
    comment: '用戶信箱'
  })
  email: string

  @Column({ name: 'org_id', type: 'int', comment: '組織編號 FK oranization.id' })
  orgId: number

  @Column({
    name: 'enable',
    type: 'tinyint',
    default: 1,
    comment: '是否啟用(0:不啟用,1:啟用)'
  })
  enable: number

  @CreateDateColumn({ name: 'create_time', type: 'timestamp', comment: '建立時間' })
  createTime: Date

  @UpdateDateColumn({ name: 'update_time', type: 'timestamp', comment: '更新時間' })
  updateTime: Date

  @ManyToOne(() => Organization, orgnization => orgnization.id)
  @JoinColumn({
    name: 'org_id',
    referencedColumnName: 'id',
    foreignKeyConstraintName: 'user_org_id'
  })
  orgnization: Organization
}
