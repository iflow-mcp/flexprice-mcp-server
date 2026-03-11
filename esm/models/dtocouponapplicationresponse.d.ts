import * as z from "zod";
import { CouponType } from "./coupontype.js";
import { Status } from "./status.js";
export type DtoCouponApplicationResponse = {
    applied_at?: string | undefined;
    coupon_association_id?: string | undefined;
    coupon_id?: string | undefined;
    coupon_snapshot?: {
        [k: string]: any;
    } | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    currency?: string | undefined;
    discount_percentage?: string | undefined;
    discount_type?: CouponType | undefined;
    discounted_amount?: string | undefined;
    environment_id?: string | undefined;
    final_price?: string | undefined;
    id?: string | undefined;
    invoice_id?: string | undefined;
    invoice_line_item_id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    original_price?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoCouponApplicationResponse$zodSchema: z.ZodType<DtoCouponApplicationResponse>;
//# sourceMappingURL=dtocouponapplicationresponse.d.ts.map