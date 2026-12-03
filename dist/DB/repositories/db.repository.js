"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBRepository = void 0;
class DBRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    create = async (data) => {
        return await this.model.create([data]);
    };
    findOne = async ({ filter, options = {}, projection }) => {
        return await this.model.findOne(filter, projection, options);
    };
    find = async ({ filter, options = {} }) => {
        let query = this.model.find(filter);
        if (options?.select)
            query = query.select(options.select);
        if (options?.limit)
            query = query.limit(options.limit);
        if (options?.skip)
            query = query.skip(options.skip);
        return await query.exec();
    };
    findById = async ({ id, options = {} }) => {
        return await this.model.findById(id, null, options);
    };
    findByIdAndUpdate = async ({ id, update, options = {} }) => {
        return await this.model.findByIdAndUpdate(id, update, {
            new: true,
            runValidators: true,
            ...options
        });
    };
    findOneAndUpdate = async ({ filter, update, options = {} }) => {
        return await this.model.findOneAndUpdate(filter, update, {
            new: true,
            runValidators: true,
            ...options
        });
    };
    deleteMany = async ({ filter }) => {
        return await this.model.deleteMany(filter);
    };
}
exports.DBRepository = DBRepository;
//# sourceMappingURL=db.repository.js.map