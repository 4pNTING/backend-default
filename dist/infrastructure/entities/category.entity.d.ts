import { CategoryModel } from '../../domain/models/category.model';
import { ActiveStatus, CategoryType } from '../../domain/enums/enum';
export declare class CategoryEntity implements CategoryModel {
    _id: string;
    uniqueId: number;
    uid: string;
    name: string;
    type: CategoryType;
    description: string;
    photo: string;
    createdAt: Date;
    updatedAt: Date;
    deletedAt: Date;
    isActive: ActiveStatus;
}
