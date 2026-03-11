import * as z from "zod";
import { SortDirection } from "./sortdirection.js";
export type SortCondition = {
    direction?: SortDirection | undefined;
    field?: string | undefined;
};
export declare const SortCondition$zodSchema: z.ZodType<SortCondition>;
//# sourceMappingURL=sortcondition.d.ts.map