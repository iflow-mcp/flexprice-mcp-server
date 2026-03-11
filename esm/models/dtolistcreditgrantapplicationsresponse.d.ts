import * as z from "zod";
import { DtoCreditGrantApplicationResponse } from "./dtocreditgrantapplicationresponse.js";
import { PaginationResponse } from "./paginationresponse.js";
export type DtoListCreditGrantApplicationsResponse = {
    items?: Array<DtoCreditGrantApplicationResponse> | undefined;
    pagination?: PaginationResponse | undefined;
};
export declare const DtoListCreditGrantApplicationsResponse$zodSchema: z.ZodType<DtoListCreditGrantApplicationsResponse>;
//# sourceMappingURL=dtolistcreditgrantapplicationsresponse.d.ts.map