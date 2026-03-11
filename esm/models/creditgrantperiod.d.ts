import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CreditGrantPeriod: {
    readonly Daily: "DAILY";
    readonly Weekly: "WEEKLY";
    readonly Monthly: "MONTHLY";
    readonly Annual: "ANNUAL";
    readonly Quarterly: "QUARTERLY";
    readonly HalfYearly: "HALF_YEARLY";
};
export type CreditGrantPeriod = ClosedEnum<typeof CreditGrantPeriod>;
export declare const CreditGrantPeriod$zodSchema: z.ZodEnum<{
    MONTHLY: "MONTHLY";
    ANNUAL: "ANNUAL";
    WEEKLY: "WEEKLY";
    DAILY: "DAILY";
    QUARTERLY: "QUARTERLY";
    HALF_YEARLY: "HALF_YEARLY";
}>;
//# sourceMappingURL=creditgrantperiod.d.ts.map