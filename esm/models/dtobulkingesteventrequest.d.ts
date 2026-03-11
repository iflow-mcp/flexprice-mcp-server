import * as z from "zod";
import { DtoIngestEventRequest } from "./dtoingesteventrequest.js";
export type DtoBulkIngestEventRequest = {
    events: Array<DtoIngestEventRequest>;
};
export declare const DtoBulkIngestEventRequest$zodSchema: z.ZodType<DtoBulkIngestEventRequest>;
//# sourceMappingURL=dtobulkingesteventrequest.d.ts.map