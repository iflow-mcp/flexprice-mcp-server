import * as z from "zod";
import { DtoInvoiceResponse } from "./dtoinvoiceresponse.js";
import { PaginationResponse } from "./paginationresponse.js";
export type DtoListInvoicesResponse = {
    items?: Array<DtoInvoiceResponse> | undefined;
    pagination?: PaginationResponse | undefined;
};
export declare const DtoListInvoicesResponse$zodSchema: z.ZodType<DtoListInvoicesResponse>;
//# sourceMappingURL=dtolistinvoicesresponse.d.ts.map