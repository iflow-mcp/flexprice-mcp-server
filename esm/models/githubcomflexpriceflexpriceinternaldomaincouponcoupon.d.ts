import * as z from "zod";
import { CouponCadence } from "./couponcadence.js";
import { CouponType } from "./coupontype.js";
import { Status } from "./status.js";
export type GithubComFlexpriceFlexpriceInternalDomainCouponCoupon = {
    amount_off?: string | undefined;
    cadence?: CouponCadence | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    currency?: string | undefined;
    duration_in_periods?: number | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    max_redemptions?: number | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    percentage_off?: string | undefined;
    redeem_after?: string | undefined;
    redeem_before?: string | undefined;
    rules?: {
        [k: string]: any;
    } | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    total_redemptions?: number | undefined;
    type?: CouponType | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const GithubComFlexpriceFlexpriceInternalDomainCouponCoupon$zodSchema: z.ZodType<GithubComFlexpriceFlexpriceInternalDomainCouponCoupon>;
//# sourceMappingURL=githubcomflexpriceflexpriceinternaldomaincouponcoupon.d.ts.map