import * as z from "zod";
import { DtoPlanResponse } from "./dtoplanresponse.js";
import { PaginationResponse } from "./paginationresponse.js";
export type DtoListPlansResponse = {
    items?: Array<DtoPlanResponse> | undefined;
    pagination?: PaginationResponse | undefined;
};
export declare const DtoListPlansResponse$zodSchema: z.ZodType<DtoListPlansResponse>;
//# sourceMappingURL=dtolistplansresponse.d.ts.map