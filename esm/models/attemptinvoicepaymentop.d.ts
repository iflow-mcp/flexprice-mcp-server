import * as z from "zod";
import { DtoSuccessResponse } from "./dtosuccessresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type AttemptInvoicePaymentRequest = {
    id: string;
};
export declare const AttemptInvoicePaymentRequest$zodSchema: z.ZodType<AttemptInvoicePaymentRequest>;
export type AttemptInvoicePaymentResponse = DtoSuccessResponse | ErrorsErrorResponse;
export declare const AttemptInvoicePaymentResponse$zodSchema: z.ZodType<AttemptInvoicePaymentResponse>;
//# sourceMappingURL=attemptinvoicepaymentop.d.ts.map