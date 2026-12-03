import { ProjectionType } from "mongoose";
import type { Model } from "mongoose";
import { QueryFilter, QueryOptions } from "mongoose";
export declare abstract class DBRepository<T> {
    readonly model: Model<T>;
    constructor(model: Model<T>);
    create: (data: Partial<T>) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>>[]>;
    findOne: ({ filter, options, projection }: {
        filter: QueryFilter<T>;
        projection?: ProjectionType<T>;
        options?: QueryOptions<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    find: ({ filter, options }: {
        filter: QueryFilter<T>;
        options?: QueryOptions<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>>[]>;
    findById: ({ id, options }: {
        id: string;
        options?: QueryOptions<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findByIdAndUpdate: ({ id, update, options }: {
        id: string;
        update: Partial<T>;
        options?: QueryOptions<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    findOneAndUpdate: ({ filter, update, options }: {
        filter: QueryFilter<T>;
        update: Partial<T>;
        options?: QueryOptions<T>;
    }) => Promise<import("mongoose").IfAny<T, any, import("mongoose").Document<unknown, {}, T, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Require_id<T> & {
        __v: number;
    } & import("mongoose").AddDefaultId<T, {}, import("mongoose").DefaultSchemaOptions>> | null>;
    deleteMany: ({ filter }: {
        filter: QueryFilter<T>;
    }) => Promise<import("mongodb").DeleteResult>;
}
//# sourceMappingURL=db.repository.d.ts.map