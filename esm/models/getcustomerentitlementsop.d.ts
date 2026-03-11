import * as z from "zod";
import { DtoCustomerEntitlementsResponse } from "./dtocustomerentitlementsresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetCustomerEntitlementsRequest = {
    id: string;
};
export declare const GetCustomerEntitlementsRequest$zodSchema: z.ZodType<GetCustomerEntitlementsRequest>;
export type GetCustomerEntitlementsResponse = DtoCustomerEntitlementsResponse | ErrorsErrorResponse;
export declare const GetCustomerEntitlementsResponse$zodSchema: z.ZodType<GetCustomerEntitlementsResponse>;
//# sourceMappingURL=getcustomerentitlementsop.d.ts.map