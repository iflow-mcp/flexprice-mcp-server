import * as z from "zod";
import { DtoEntitlementSource } from "./dtoentitlementsource.js";
import { DtoFeatureResponse } from "./dtofeatureresponse.js";
export type DtoFeatureUsageSummary = {
    current_usage?: string | undefined;
    feature?: DtoFeatureResponse | undefined;
    is_enabled?: boolean | undefined;
    is_soft_limit?: boolean | undefined;
    is_unlimited?: boolean | undefined;
    next_usage_reset_at?: string | undefined;
    sources?: Array<DtoEntitlementSource> | undefined;
    total_limit?: number | undefined;
    usage_percent?: string | undefined;
};
export declare const DtoFeatureUsageSummary$zodSchema: z.ZodType<DtoFeatureUsageSummary>;
//# sourceMappingURL=dtofeatureusagesummary.d.ts.map