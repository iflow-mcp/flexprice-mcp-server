import * as z from "zod";
import { DtoSuccessResponse } from "./dtosuccessresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type FinalizeInvoiceRequest = {
    id: string;
};
export declare const FinalizeInvoiceRequest$zodSchema: z.ZodType<FinalizeInvoiceRequest>;
export type FinalizeInvoiceResponse = DtoSuccessResponse | ErrorsErrorResponse;
export declare const FinalizeInvoiceResponse$zodSchema: z.ZodType<FinalizeInvoiceResponse>;
//# sourceMappingURL=finalizeinvoiceop.d.ts.map