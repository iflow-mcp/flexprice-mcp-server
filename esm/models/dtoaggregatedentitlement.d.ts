import * as z from "zod";
import { EntitlementUsageResetPeriod } from "./entitlementusageresetperiod.js";
export type DtoAggregatedEntitlement = {
    is_enabled?: boolean | undefined;
    is_soft_limit?: boolean | undefined;
    static_values?: Array<string> | undefined;
    usage_limit?: number | undefined;
    usage_reset_period?: EntitlementUsageResetPeriod | undefined;
};
export declare const DtoAggregatedEntitlement$zodSchema: z.ZodType<DtoAggregatedEntitlement>;
//# sourceMappingURL=dtoaggregatedentitlement.d.ts.map