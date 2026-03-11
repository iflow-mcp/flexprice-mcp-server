import * as z from "zod";
import { GithubComFlexpriceFlexpriceInternalDomainCouponCoupon } from "./githubcomflexpriceflexpriceinternaldomaincouponcoupon.js";
import { Status } from "./status.js";
export type DtoCouponAssociationResponse = {
    coupon?: GithubComFlexpriceFlexpriceInternalDomainCouponCoupon | undefined;
    coupon_id?: string | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    end_date?: string | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    start_date?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
    subscription_line_item_id?: string | undefined;
    subscription_phase_id?: string | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoCouponAssociationResponse$zodSchema: z.ZodType<DtoCouponAssociationResponse>;
//# sourceMappingURL=dtocouponassociationresponse.d.ts.map