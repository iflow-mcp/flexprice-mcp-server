import * as z from "zod";
import { MeterAggregation } from "./meteraggregation.js";
import { MeterFilter } from "./meterfilter.js";
import { ResetUsage } from "./resetusage.js";
import { Status } from "./status.js";
export type MeterMeter = {
    aggregation?: MeterAggregation | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    environment_id?: string | undefined;
    event_name?: string | undefined;
    filters?: Array<MeterFilter> | undefined;
    id?: string | undefined;
    name?: string | undefined;
    reset_usage?: ResetUsage | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const MeterMeter$zodSchema: z.ZodType<MeterMeter>;
//# sourceMappingURL=metermeter.d.ts.map