import * as z from "zod";
import { DtoCustomerResponse } from "./dtocustomerresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetCustomerRequest = {
    id: string;
};
export declare const GetCustomerRequest$zodSchema: z.ZodType<GetCustomerRequest>;
export type GetCustomerResponse = DtoCustomerResponse | ErrorsErrorResponse;
export declare const GetCustomerResponse$zodSchema: z.ZodType<GetCustomerResponse>;
//# sourceMappingURL=getcustomerop.d.ts.map