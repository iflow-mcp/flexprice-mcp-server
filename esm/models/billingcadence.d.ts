import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const BillingCadence: {
    readonly Recurring: "RECURRING";
    readonly Onetime: "ONETIME";
};
export type BillingCadence = ClosedEnum<typeof BillingCadence>;
export declare const BillingCadence$zodSchema: z.ZodEnum<{
    RECURRING: "RECURRING";
    ONETIME: "ONETIME";
}>;
//# sourceMappingURL=billingcadence.d.ts.map