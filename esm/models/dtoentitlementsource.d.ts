import * as z from "zod";
import { BillingPeriod } from "./billingperiod.js";
import { DtoEntitlementSourceEntityType } from "./dtoentitlementsourceentitytype.js";
export type DtoEntitlementSource = {
    entitlement_id?: string | undefined;
    entity_id?: string | undefined;
    entity_name?: string | undefined;
    entity_type?: DtoEntitlementSourceEntityType | undefined;
    is_enabled?: boolean | undefined;
    quantity?: number | undefined;
    static_value?: string | undefined;
    subscription_id?: string | undefined;
    usage_limit?: number | undefined;
    usage_reset_period?: BillingPeriod | undefined;
};
export declare const DtoEntitlementSource$zodSchema: z.ZodType<DtoEntitlementSource>;
//# sourceMappingURL=dtoentitlementsource.d.ts.map