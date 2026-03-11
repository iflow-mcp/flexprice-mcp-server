import * as z from "zod";
import { DtoInvoiceResponse } from "./dtoinvoiceresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetInvoicePreviewResponse = DtoInvoiceResponse | ErrorsErrorResponse;
export declare const GetInvoicePreviewResponse$zodSchema: z.ZodType<GetInvoicePreviewResponse>;
//# sourceMappingURL=getinvoicepreviewop.d.ts.map