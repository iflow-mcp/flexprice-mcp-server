import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const AggregationType: {
    readonly Count: "COUNT";
    readonly Sum: "SUM";
    readonly Avg: "AVG";
    readonly CountUnique: "COUNT_UNIQUE";
    readonly Latest: "LATEST";
    readonly SumWithMultiplier: "SUM_WITH_MULTIPLIER";
    readonly Max: "MAX";
    readonly WeightedSum: "WEIGHTED_SUM";
};
export type AggregationType = ClosedEnum<typeof AggregationType>;
export declare const AggregationType$zodSchema: z.ZodEnum<{
    COUNT: "COUNT";
    SUM: "SUM";
    AVG: "AVG";
    COUNT_UNIQUE: "COUNT_UNIQUE";
    LATEST: "LATEST";
    SUM_WITH_MULTIPLIER: "SUM_WITH_MULTIPLIER";
    MAX: "MAX";
    WEIGHTED_SUM: "WEIGHTED_SUM";
}>;
//# sourceMappingURL=aggregationtype.d.ts.map