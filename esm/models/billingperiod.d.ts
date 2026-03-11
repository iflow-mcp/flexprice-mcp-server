import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const BillingPeriod: {
    readonly Monthly: "MONTHLY";
    readonly Annual: "ANNUAL";
    readonly Weekly: "WEEKLY";
    readonly Daily: "DAILY";
    readonly Quarterly: "QUARTERLY";
    readonly HalfYearly: "HALF_YEARLY";
};
export type BillingPeriod = ClosedEnum<typeof BillingPeriod>;
export declare const BillingPeriod$zodSchema: z.ZodEnum<{
    MONTHLY: "MONTHLY";
    ANNUAL: "ANNUAL";
    WEEKLY: "WEEKLY";
    DAILY: "DAILY";
    QUARTERLY: "QUARTERLY";
    HALF_YEARLY: "HALF_YEARLY";
}>;
//# sourceMappingURL=billingperiod.d.ts.map