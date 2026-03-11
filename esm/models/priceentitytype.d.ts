import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const PriceEntityType: {
    readonly Plan: "PLAN";
    readonly Subscription: "SUBSCRIPTION";
    readonly Addon: "ADDON";
    readonly Price: "PRICE";
    readonly Costsheet: "COSTSHEET";
};
export type PriceEntityType = ClosedEnum<typeof PriceEntityType>;
export declare const PriceEntityType$zodSchema: z.ZodEnum<{
    PLAN: "PLAN";
    SUBSCRIPTION: "SUBSCRIPTION";
    ADDON: "ADDON";
    PRICE: "PRICE";
    COSTSHEET: "COSTSHEET";
}>;
//# sourceMappingURL=priceentitytype.d.ts.map