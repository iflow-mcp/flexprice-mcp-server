import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const EntitlementEntityType: {
    readonly Plan: "PLAN";
    readonly Subscription: "SUBSCRIPTION";
    readonly Addon: "ADDON";
};
export type EntitlementEntityType = ClosedEnum<typeof EntitlementEntityType>;
export declare const EntitlementEntityType$zodSchema: z.ZodEnum<{
    PLAN: "PLAN";
    SUBSCRIPTION: "SUBSCRIPTION";
    ADDON: "ADDON";
}>;
//# sourceMappingURL=entitlemententitytype.d.ts.map