import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const SubscriptionLineItemEntityType: {
    readonly Plan: "plan";
    readonly Addon: "addon";
    readonly Subscription: "subscription";
};
export type SubscriptionLineItemEntityType = ClosedEnum<typeof SubscriptionLineItemEntityType>;
export declare const SubscriptionLineItemEntityType$zodSchema: z.ZodEnum<{
    plan: "plan";
    addon: "addon";
    subscription: "subscription";
}>;
//# sourceMappingURL=subscriptionlineitementitytype.d.ts.map