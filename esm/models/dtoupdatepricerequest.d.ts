import * as z from "zod";
import { BillingModel } from "./billingmodel.js";
import { BillingTier } from "./billingtier.js";
import { DtoCreatePriceTier } from "./dtocreatepricetier.js";
import { PriceTransformQuantity } from "./pricetransformquantity.js";
export type DtoUpdatePriceRequest = {
    amount?: string | undefined;
    billing_model?: BillingModel | undefined;
    description?: string | undefined;
    display_name?: string | undefined;
    effective_from?: string | undefined;
    group_id?: string | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    price_unit_amount?: string | undefined;
    price_unit_tiers?: Array<DtoCreatePriceTier> | undefined;
    tier_mode?: BillingTier | undefined;
    tiers?: Array<DtoCreatePriceTier> | undefined;
    transform_quantity?: PriceTransformQuantity | undefined;
};
export declare const DtoUpdatePriceRequest$zodSchema: z.ZodType<DtoUpdatePriceRequest>;
//# sourceMappingURL=dtoupdatepricerequest.d.ts.map