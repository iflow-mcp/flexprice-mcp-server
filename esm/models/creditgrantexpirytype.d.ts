import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CreditGrantExpiryType: {
    readonly Never: "NEVER";
    readonly Duration: "DURATION";
    readonly BillingCycle: "BILLING_CYCLE";
};
export type CreditGrantExpiryType = ClosedEnum<typeof CreditGrantExpiryType>;
export declare const CreditGrantExpiryType$zodSchema: z.ZodEnum<{
    NEVER: "NEVER";
    DURATION: "DURATION";
    BILLING_CYCLE: "BILLING_CYCLE";
}>;
//# sourceMappingURL=creditgrantexpirytype.d.ts.map