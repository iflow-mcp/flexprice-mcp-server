import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CouponType: {
    readonly Fixed: "fixed";
    readonly Percentage: "percentage";
};
export type CouponType = ClosedEnum<typeof CouponType>;
export declare const CouponType$zodSchema: z.ZodEnum<{
    fixed: "fixed";
    percentage: "percentage";
}>;
//# sourceMappingURL=coupontype.d.ts.map