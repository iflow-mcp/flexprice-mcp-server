import * as z from "zod";
import { AggregationType } from "./aggregationtype.js";
import { DtoUsageResult } from "./dtousageresult.js";
export type DtoGetUsageResponse = {
    event_name?: string | undefined;
    results?: Array<DtoUsageResult> | undefined;
    type?: AggregationType | undefined;
    value?: number | undefined;
};
export declare const DtoGetUsageResponse$zodSchema: z.ZodType<DtoGetUsageResponse>;
//# sourceMappingURL=dtogetusageresponse.d.ts.map