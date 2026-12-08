import { QueryRunner } from 'typeorm';
import { CategoryEntity } from '@infrastructure/entities/category.entity';
import { UpdateCategoryRequest } from '@domain/models/category.model';

export class UpdateCategoryAction {
  constructor(private readonly session: QueryRunner) { }

  public async execute(params: UpdateCategoryRequest): Promise<void> {
    try {
      const updateData: Partial<CategoryEntity> = {
        updatedAt: new Date(),
      };
      if (params.name !== undefined) updateData.name = params.name;
      if (params.type !== undefined) updateData.type = params.type;
      if (params.description !== undefined) updateData.description = params.description;
      if (params.photo !== undefined) updateData.photo = params.photo;
      if (params.isActive !== undefined) updateData.isActive = params.isActive;

      await this.session.manager.update(CategoryEntity, params._id, updateData);
    } catch (error) {
      console.error('ERROR UpdateCategoryAction', error?.message);
      throw error instanceof Error ? error : new Error(error?.message);
    }
  }
}