import * as z from "zod";
import { DtoCustomerResponse } from "./dtocustomerresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetCustomerByExternalIdRequest = {
    external_id: string;
};
export declare const GetCustomerByExternalIdRequest$zodSchema: z.ZodType<GetCustomerByExternalIdRequest>;
export type GetCustomerByExternalIdResponse = DtoCustomerResponse | ErrorsErrorResponse;
export declare const GetCustomerByExternalIdResponse$zodSchema: z.ZodType<GetCustomerByExternalIdResponse>;
//# sourceMappingURL=getcustomerbyexternalidop.d.ts.map