import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CreditGrantScope: {
    readonly Plan: "PLAN";
    readonly Subscription: "SUBSCRIPTION";
};
export type CreditGrantScope = ClosedEnum<typeof CreditGrantScope>;
export declare const CreditGrantScope$zodSchema: z.ZodEnum<{
    PLAN: "PLAN";
    SUBSCRIPTION: "SUBSCRIPTION";
}>;
//# sourceMappingURL=creditgrantscope.d.ts.map