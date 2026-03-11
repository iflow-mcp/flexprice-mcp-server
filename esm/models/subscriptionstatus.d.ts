import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const SubscriptionStatus: {
    readonly Active: "active";
    readonly Paused: "paused";
    readonly Cancelled: "cancelled";
    readonly Incomplete: "incomplete";
    readonly Trialing: "trialing";
    readonly Draft: "draft";
};
export type SubscriptionStatus = ClosedEnum<typeof SubscriptionStatus>;
export declare const SubscriptionStatus$zodSchema: z.ZodEnum<{
    incomplete: "incomplete";
    cancelled: "cancelled";
    active: "active";
    paused: "paused";
    trialing: "trialing";
    draft: "draft";
}>;
//# sourceMappingURL=subscriptionstatus.d.ts.map