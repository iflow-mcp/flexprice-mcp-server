import * as z from "zod";
import { DtoInvoiceResponse } from "./dtoinvoiceresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type CreateInvoiceResponse = DtoInvoiceResponse | ErrorsErrorResponse;
export declare const CreateInvoiceResponse$zodSchema: z.ZodType<CreateInvoiceResponse>;
//# sourceMappingURL=createinvoiceop.d.ts.map