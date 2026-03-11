import * as z from "zod";
import { DtoInvoiceResponse } from "./dtoinvoiceresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetInvoiceRequest = {
    id: string;
    expand_by_source?: boolean | undefined;
    group_by?: Array<string> | undefined;
};
export declare const GetInvoiceRequest$zodSchema: z.ZodType<GetInvoiceRequest>;
export type GetInvoiceResponse = DtoInvoiceResponse | ErrorsErrorResponse;
export declare const GetInvoiceResponse$zodSchema: z.ZodType<GetInvoiceResponse>;
//# sourceMappingURL=getinvoiceop.d.ts.map