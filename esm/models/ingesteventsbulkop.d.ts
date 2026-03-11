import * as z from "zod";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type IngestEventsBulkResponse = {
    [k: string]: string;
} | ErrorsErrorResponse;
export declare const IngestEventsBulkResponse$zodSchema: z.ZodType<IngestEventsBulkResponse>;
//# sourceMappingURL=ingesteventsbulkop.d.ts.map