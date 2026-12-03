
import { ProjectionType } from "mongoose";
import type { Model, PopulateOptions } from "mongoose";
import { QueryFilter, QueryOptions } from "mongoose";

export abstract class DBRepository<T> {

    constructor(public readonly model: Model<T>) {}

    create = async (data: Partial<T>) => {
        return await this.model.create([data]);
    };

    findOne = async ({
        filter,
        options = {},
        projection
    }: {
        filter: QueryFilter<T>;
        projection?: ProjectionType<T>;
        options?: QueryOptions<T>;
    }) => {
        return await this.model.findOne(filter, projection, options);
    };

    find = async ({
        filter,
        options = {}
    }: {
        filter: QueryFilter<T>;
        options?: QueryOptions<T>;
    }) => {
        let query = this.model.find(filter);

        if (options?.select)
            query = query.select(options.select);

        if (options?.limit)
            query = query.limit(options.limit);

        if (options?.skip)
            query = query.skip(options.skip);

        return await query.exec();
    };

    findById = async ({
        id,
        options = {}
    }: {
        id: string;
        options?: QueryOptions<T>;
    }) => {
        return await this.model.findById(id, null, options);
    };

    findByIdAndUpdate = async ({
        id,
        update,
        options = {}
    }: {
        id: string;
        update: Partial<T>;
        options?: QueryOptions<T>;
    }) => {
        return await this.model.findByIdAndUpdate(id, update, {
            new: true,
            runValidators: true,
            ...options
        });
    };

    findOneAndUpdate = async ({
        filter,
        update,
        options = {}
    }: {
        filter: QueryFilter<T>;
        update: Partial<T>;
        options?: QueryOptions<T>;
    }) => {
        return await this.model.findOneAndUpdate(filter, update, {
            new: true,
            runValidators: true,
            ...options
        });
    };

    deleteMany = async ({
        filter
    }: {
        filter: QueryFilter<T>;
    }) => {
        return await this.model.deleteMany(filter);
    };
}
