import * as z from "zod";
export type DtoFeatureUsageInfo = {
    customer_id?: string | undefined;
    feature_id?: string | undefined;
    meter_id?: string | undefined;
    price_id?: string | undefined;
    processed_at?: string | undefined;
    qty_total?: string | undefined;
    sub_line_item_id?: string | undefined;
    subscription_id?: string | undefined;
};
export declare const DtoFeatureUsageInfo$zodSchema: z.ZodType<DtoFeatureUsageInfo>;
//# sourceMappingURL=dtofeatureusageinfo.d.ts.map