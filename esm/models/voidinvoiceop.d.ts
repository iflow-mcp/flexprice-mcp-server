import * as z from "zod";
import { DtoSuccessResponse } from "./dtosuccessresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type VoidInvoiceRequest = {
    id: string;
};
export declare const VoidInvoiceRequest$zodSchema: z.ZodType<VoidInvoiceRequest>;
export type VoidInvoiceResponse = DtoSuccessResponse | ErrorsErrorResponse;
export declare const VoidInvoiceResponse$zodSchema: z.ZodType<VoidInvoiceResponse>;
//# sourceMappingURL=voidinvoiceop.d.ts.map