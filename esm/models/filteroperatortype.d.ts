import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const FilterOperatorType: {
    readonly Eq: "eq";
    readonly Contains: "contains";
    readonly NotContains: "not_contains";
    readonly Gt: "gt";
    readonly Lt: "lt";
    readonly In: "in";
    readonly NotIn: "not_in";
    readonly Before: "before";
    readonly After: "after";
};
export type FilterOperatorType = ClosedEnum<typeof FilterOperatorType>;
export declare const FilterOperatorType$zodSchema: z.ZodEnum<{
    in: "in";
    eq: "eq";
    contains: "contains";
    not_contains: "not_contains";
    gt: "gt";
    lt: "lt";
    not_in: "not_in";
    before: "before";
    after: "after";
}>;
//# sourceMappingURL=filteroperatortype.d.ts.map