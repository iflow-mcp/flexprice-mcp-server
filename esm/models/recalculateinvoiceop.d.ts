import * as z from "zod";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
import { ModelsTemporalWorkflowResult } from "./modelstemporalworkflowresult.js";
export type RecalculateInvoiceRequest = {
    id: string;
};
export declare const RecalculateInvoiceRequest$zodSchema: z.ZodType<RecalculateInvoiceRequest>;
export type RecalculateInvoiceResponse = ModelsTemporalWorkflowResult | ErrorsErrorResponse;
export declare const RecalculateInvoiceResponse$zodSchema: z.ZodType<RecalculateInvoiceResponse>;
//# sourceMappingURL=recalculateinvoiceop.d.ts.map