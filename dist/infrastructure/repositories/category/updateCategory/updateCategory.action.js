"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCategoryAction = void 0;
const category_entity_1 = require("../../../entities/category.entity.js");
class UpdateCategoryAction {
    constructor(session) {
        this.session = session;
    }
    async execute(params) {
        try {
            const updateData = {
                updatedAt: new Date(),
            };
            if (params.name !== undefined)
                updateData.name = params.name;
            if (params.type !== undefined)
                updateData.type = params.type;
            if (params.description !== undefined)
                updateData.description = params.description;
            if (params.photo !== undefined)
                updateData.photo = params.photo;
            if (params.isActive !== undefined)
                updateData.isActive = params.isActive;
            await this.session.manager.update(category_entity_1.CategoryEntity, params._id, updateData);
        }
        catch (error) {
            console.error('ERROR UpdateCategoryAction', error?.message);
            throw error instanceof Error ? error : new Error(error?.message);
        }
    }
}
exports.UpdateCategoryAction = UpdateCategoryAction;
//# sourceMappingURL=updateCategory.action.js.map