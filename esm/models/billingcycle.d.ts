import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const BillingCycle: {
    readonly Anniversary: "anniversary";
    readonly Calendar: "calendar";
};
export type BillingCycle = ClosedEnum<typeof BillingCycle>;
export declare const BillingCycle$zodSchema: z.ZodEnum<{
    anniversary: "anniversary";
    calendar: "calendar";
}>;
//# sourceMappingURL=billingcycle.d.ts.map