import * as z from "zod";
import { DtoInvoiceResponse } from "./dtoinvoiceresponse.js";
import { DtoUpdatePaymentStatusRequest } from "./dtoupdatepaymentstatusrequest.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type UpdateInvoicePaymentStatusRequest = {
    id: string;
    body: DtoUpdatePaymentStatusRequest;
};
export declare const UpdateInvoicePaymentStatusRequest$zodSchema: z.ZodType<UpdateInvoicePaymentStatusRequest>;
export type UpdateInvoicePaymentStatusResponse = DtoInvoiceResponse | ErrorsErrorResponse;
export declare const UpdateInvoicePaymentStatusResponse$zodSchema: z.ZodType<UpdateInvoicePaymentStatusResponse>;
//# sourceMappingURL=updateinvoicepaymentstatusop.d.ts.map