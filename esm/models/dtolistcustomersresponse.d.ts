import * as z from "zod";
import { DtoCustomerResponse } from "./dtocustomerresponse.js";
import { PaginationResponse } from "./paginationresponse.js";
/**
 * Response object for listing customers with pagination
 */
export type DtoListCustomersResponse = {
    items?: Array<DtoCustomerResponse> | undefined;
    pagination?: PaginationResponse | undefined;
};
export declare const DtoListCustomersResponse$zodSchema: z.ZodType<DtoListCustomersResponse>;
//# sourceMappingURL=dtolistcustomersresponse.d.ts.map