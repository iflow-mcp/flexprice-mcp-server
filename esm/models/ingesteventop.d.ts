import * as z from "zod";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type IngestEventResponse = {
    [k: string]: string;
} | ErrorsErrorResponse;
export declare const IngestEventResponse$zodSchema: z.ZodType<IngestEventResponse>;
//# sourceMappingURL=ingesteventop.d.ts.map