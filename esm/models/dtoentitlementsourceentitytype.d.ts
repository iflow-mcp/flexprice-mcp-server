import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const DtoEntitlementSourceEntityType: {
    readonly Plan: "plan";
    readonly Addon: "addon";
    readonly Subscription: "subscription";
};
export type DtoEntitlementSourceEntityType = ClosedEnum<typeof DtoEntitlementSourceEntityType>;
export declare const DtoEntitlementSourceEntityType$zodSchema: z.ZodEnum<{
    plan: "plan";
    addon: "addon";
    subscription: "subscription";
}>;
//# sourceMappingURL=dtoentitlementsourceentitytype.d.ts.map