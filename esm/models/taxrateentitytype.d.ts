import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const TaxRateEntityType: {
    readonly Customer: "customer";
    readonly Subscription: "subscription";
    readonly Invoice: "invoice";
    readonly Tenant: "tenant";
};
export type TaxRateEntityType = ClosedEnum<typeof TaxRateEntityType>;
export declare const TaxRateEntityType$zodSchema: z.ZodEnum<{
    subscription: "subscription";
    customer: "customer";
    invoice: "invoice";
    tenant: "tenant";
}>;
//# sourceMappingURL=taxrateentitytype.d.ts.map