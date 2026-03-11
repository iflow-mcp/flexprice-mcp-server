import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const EntitlementUsageResetPeriod: {
    readonly Monthly: "MONTHLY";
    readonly Annual: "ANNUAL";
    readonly Weekly: "WEEKLY";
    readonly Daily: "DAILY";
    readonly Quarterly: "QUARTERLY";
    readonly HalfYearly: "HALF_YEARLY";
    readonly Never: "NEVER";
};
export type EntitlementUsageResetPeriod = ClosedEnum<typeof EntitlementUsageResetPeriod>;
export declare const EntitlementUsageResetPeriod$zodSchema: z.ZodEnum<{
    MONTHLY: "MONTHLY";
    ANNUAL: "ANNUAL";
    WEEKLY: "WEEKLY";
    DAILY: "DAILY";
    QUARTERLY: "QUARTERLY";
    HALF_YEARLY: "HALF_YEARLY";
    NEVER: "NEVER";
}>;
//# sourceMappingURL=entitlementusageresetperiod.d.ts.map