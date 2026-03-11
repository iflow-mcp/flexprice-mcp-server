import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const BillingModel: {
    readonly FlatFee: "FLAT_FEE";
    readonly Package: "PACKAGE";
    readonly Tiered: "TIERED";
};
export type BillingModel = ClosedEnum<typeof BillingModel>;
export declare const BillingModel$zodSchema: z.ZodEnum<{
    FLAT_FEE: "FLAT_FEE";
    PACKAGE: "PACKAGE";
    TIERED: "TIERED";
}>;
//# sourceMappingURL=billingmodel.d.ts.map