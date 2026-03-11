import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const ResetUsage: {
    readonly BillingPeriod: "BILLING_PERIOD";
    readonly Never: "NEVER";
};
export type ResetUsage = ClosedEnum<typeof ResetUsage>;
export declare const ResetUsage$zodSchema: z.ZodEnum<{
    NEVER: "NEVER";
    BILLING_PERIOD: "BILLING_PERIOD";
}>;
//# sourceMappingURL=resetusage.d.ts.map