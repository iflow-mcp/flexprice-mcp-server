import * as z from "zod";
import { AggregationType } from "./aggregationtype.js";
import { WindowSize } from "./windowsize.js";
export type MeterAggregation = {
    bucket_size?: WindowSize | undefined;
    expression?: string | undefined;
    field?: string | undefined;
    group_by?: string | undefined;
    multiplier?: string | undefined;
    type?: AggregationType | undefined;
};
export declare const MeterAggregation$zodSchema: z.ZodType<MeterAggregation>;
//# sourceMappingURL=meteraggregation.d.ts.map