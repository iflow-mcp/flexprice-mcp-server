import * as z from "zod";
import { DataType } from "./datatype.js";
import { FilterOperatorType } from "./filteroperatortype.js";
import { Value } from "./value.js";
export type FilterCondition = {
    data_type?: DataType | undefined;
    field?: string | undefined;
    operator?: FilterOperatorType | undefined;
    value?: Value | undefined;
};
export declare const FilterCondition$zodSchema: z.ZodType<FilterCondition>;
//# sourceMappingURL=filtercondition.d.ts.map