import * as z from "zod";
import { BillingCadence } from "./billingcadence.js";
import { BillingModel } from "./billingmodel.js";
import { BillingPeriod } from "./billingperiod.js";
import { BillingTier } from "./billingtier.js";
import { DtoCreatePriceTier } from "./dtocreatepricetier.js";
import { DtoPriceUnitConfig } from "./dtopriceunitconfig.js";
import { InvoiceCadence } from "./invoicecadence.js";
import { PriceEntityType } from "./priceentitytype.js";
import { PriceTransformQuantity } from "./pricetransformquantity.js";
import { PriceType } from "./pricetype.js";
import { PriceUnitType } from "./priceunittype.js";
export type DtoCreatePriceRequest = {
    amount?: string | undefined;
    billing_cadence: BillingCadence;
    billing_model: BillingModel;
    billing_period: BillingPeriod;
    billing_period_count?: number | undefined;
    currency: string;
    description?: string | undefined;
    display_name?: string | undefined;
    end_date?: string | undefined;
    entity_id: string;
    entity_type: PriceEntityType;
    filter_values?: {
        [k: string]: Array<string>;
    } | undefined;
    group_id?: string | undefined;
    invoice_cadence: InvoiceCadence;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    meter_id?: string | undefined;
    min_quantity?: number | undefined;
    price_unit_config?: DtoPriceUnitConfig | undefined;
    price_unit_type: PriceUnitType;
    start_date?: string | undefined;
    tier_mode?: BillingTier | undefined;
    tiers?: Array<DtoCreatePriceTier> | undefined;
    transform_quantity?: PriceTransformQuantity | undefined;
    trial_period?: number | undefined;
    type: PriceType;
};
export declare const DtoCreatePriceRequest$zodSchema: z.ZodType<DtoCreatePriceRequest>;
//# sourceMappingURL=dtocreatepricerequest.d.ts.map