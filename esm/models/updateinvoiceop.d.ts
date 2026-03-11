import * as z from "zod";
import { DtoInvoiceResponse } from "./dtoinvoiceresponse.js";
import { DtoUpdateInvoiceRequest } from "./dtoupdateinvoicerequest.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type UpdateInvoiceRequest = {
    id: string;
    body: DtoUpdateInvoiceRequest;
};
export declare const UpdateInvoiceRequest$zodSchema: z.ZodType<UpdateInvoiceRequest>;
export type UpdateInvoiceResponse = DtoInvoiceResponse | ErrorsErrorResponse;
export declare const UpdateInvoiceResponse$zodSchema: z.ZodType<UpdateInvoiceResponse>;
//# sourceMappingURL=updateinvoiceop.d.ts.map