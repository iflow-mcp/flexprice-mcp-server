import * as z from "zod";
import { DtoListInvoicesResponse } from "./dtolistinvoicesresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type QueryInvoiceResponse = DtoListInvoicesResponse | ErrorsErrorResponse;
export declare const QueryInvoiceResponse$zodSchema: z.ZodType<QueryInvoiceResponse>;
//# sourceMappingURL=queryinvoiceop.d.ts.map