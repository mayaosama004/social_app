"use strict";
// import { number, string } from "zod";
Object.defineProperty(exports, "__esModule", { value: true });
// export abstract class DBrepo<T>{
//     paginate = async ({page, limit, filter}: {
//         page?: number | string,
//         limit?: number | string,
//         filter?: Queryfilter<T>,
//     }) =>{
//         page = Number(page)||1,
//         limit = Number(page)||2
//         if (page<0) {
//             page=1
//         }
//         if (limit<0) {
//             limit=2
//         }
//         const skip = (page -1)*limit
//         let [data,totaldocs]= await Promise.all([
//             this.model.find({...(filter || {})})
//             .limit(Number(limit))
//             .skip(Number(skip)),
//             this.model.countDocuments({...(filter||{})})
//         ])
//         const totalPages = Math.ceil(totaldocs/limit)
//         return{
//             meta: {
//                 currentpage:page,
//                 limit,
//                 totalPages,
//                 totaldocs
//             },
//             data
//         }
//     }
// }
//# sourceMappingURL=DBrepo.js.map