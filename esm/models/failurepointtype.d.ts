import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const FailurePointType: {
    readonly CustomerLookup: "customer_lookup";
    readonly MeterLookup: "meter_lookup";
    readonly PriceLookup: "price_lookup";
    readonly SubscriptionLineItemLookup: "subscription_line_item_lookup";
};
export type FailurePointType = ClosedEnum<typeof FailurePointType>;
export declare const FailurePointType$zodSchema: z.ZodEnum<{
    customer_lookup: "customer_lookup";
    meter_lookup: "meter_lookup";
    price_lookup: "price_lookup";
    subscription_line_item_lookup: "subscription_line_item_lookup";
}>;
//# sourceMappingURL=failurepointtype.d.ts.map