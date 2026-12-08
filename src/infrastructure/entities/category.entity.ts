import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToMany } from 'typeorm';
import { CategoryModel } from '../../domain/models/category.model';
import { ActiveStatus, CategoryType } from '../../domain/enums/enum';

@Entity('categories')
export class CategoryEntity implements CategoryModel {
  @PrimaryGeneratedColumn('uuid')
  _id: string;

  @Column({ type: 'int', default: 0 })
  uniqueId: number;

  @Column({ nullable: true })
  uid: string;

  @Column({ unique: true })
  name: string;

  @Column({
    type: 'enum',
    enum: CategoryType,
    default: CategoryType.food,
  })
  type: CategoryType;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  photo: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @Column({
    type: 'enum',
    enum: ActiveStatus,
    default: ActiveStatus.active
  })
  isActive: ActiveStatus;



}