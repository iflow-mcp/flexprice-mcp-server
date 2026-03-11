import * as z from "zod";
import { MeterAggregation } from "./meteraggregation.js";
import { MeterFilter } from "./meterfilter.js";
import { ResetUsage } from "./resetusage.js";
export type DtoMeterResponse = {
    aggregation?: MeterAggregation | undefined;
    created_at?: string | undefined;
    event_name?: string | undefined;
    filters?: Array<MeterFilter> | undefined;
    id?: string | undefined;
    name?: string | undefined;
    reset_usage?: ResetUsage | undefined;
    status?: string | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
};
export declare const DtoMeterResponse$zodSchema: z.ZodType<DtoMeterResponse>;
//# sourceMappingURL=dtometerresponse.d.ts.map