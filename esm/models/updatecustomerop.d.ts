import * as z from "zod";
import { DtoCustomerResponse } from "./dtocustomerresponse.js";
import { DtoUpdateCustomerRequest } from "./dtoupdatecustomerrequest.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type UpdateCustomerRequest = {
    id?: string | undefined;
    external_customer_id?: string | undefined;
    body: DtoUpdateCustomerRequest;
};
export declare const UpdateCustomerRequest$zodSchema: z.ZodType<UpdateCustomerRequest>;
export type UpdateCustomerResponse = DtoCustomerResponse | ErrorsErrorResponse;
export declare const UpdateCustomerResponse$zodSchema: z.ZodType<UpdateCustomerResponse>;
//# sourceMappingURL=updatecustomerop.d.ts.map