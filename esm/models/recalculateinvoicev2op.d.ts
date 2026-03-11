import * as z from "zod";
import { DtoInvoiceResponse } from "./dtoinvoiceresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type RecalculateInvoiceV2Request = {
    id: string;
    finalize?: boolean | undefined;
};
export declare const RecalculateInvoiceV2Request$zodSchema: z.ZodType<RecalculateInvoiceV2Request>;
export type RecalculateInvoiceV2Response = DtoInvoiceResponse | ErrorsErrorResponse;
export declare const RecalculateInvoiceV2Response$zodSchema: z.ZodType<RecalculateInvoiceV2Response>;
//# sourceMappingURL=recalculateinvoicev2op.d.ts.map