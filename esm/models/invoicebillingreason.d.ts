import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const InvoiceBillingReason: {
    readonly SubscriptionCreate: "SUBSCRIPTION_CREATE";
    readonly SubscriptionCycle: "SUBSCRIPTION_CYCLE";
    readonly SubscriptionUpdate: "SUBSCRIPTION_UPDATE";
    readonly Proration: "PRORATION";
    readonly Manual: "MANUAL";
};
export type InvoiceBillingReason = ClosedEnum<typeof InvoiceBillingReason>;
export declare const InvoiceBillingReason$zodSchema: z.ZodEnum<{
    SUBSCRIPTION_CREATE: "SUBSCRIPTION_CREATE";
    SUBSCRIPTION_CYCLE: "SUBSCRIPTION_CYCLE";
    SUBSCRIPTION_UPDATE: "SUBSCRIPTION_UPDATE";
    PRORATION: "PRORATION";
    MANUAL: "MANUAL";
}>;
//# sourceMappingURL=invoicebillingreason.d.ts.map