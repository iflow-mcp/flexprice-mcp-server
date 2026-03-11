import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CouponCadence: {
    readonly Once: "once";
    readonly Repeated: "repeated";
    readonly Forever: "forever";
};
export type CouponCadence = ClosedEnum<typeof CouponCadence>;
export declare const CouponCadence$zodSchema: z.ZodEnum<{
    once: "once";
    repeated: "repeated";
    forever: "forever";
}>;
//# sourceMappingURL=couponcadence.d.ts.map