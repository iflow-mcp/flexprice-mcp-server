import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
import { FilterCondition } from "./filtercondition.js";
import { SortCondition } from "./sortcondition.js";
import { Status } from "./status.js";
export declare const PlanFilterOrder: {
    readonly Asc: "asc";
    readonly Desc: "desc";
};
export type PlanFilterOrder = ClosedEnum<typeof PlanFilterOrder>;
export declare const PlanFilterOrder$zodSchema: z.ZodEnum<{
    asc: "asc";
    desc: "desc";
}>;
export type PlanFilter = {
    end_time?: string | undefined;
    expand?: string | undefined;
    filters?: Array<FilterCondition> | undefined;
    limit?: number | undefined;
    lookup_key?: string | undefined;
    offset?: number | undefined;
    order?: PlanFilterOrder | undefined;
    plan_ids?: Array<string> | undefined;
    sort?: Array<SortCondition> | undefined;
    start_time?: string | undefined;
    status?: Status | undefined;
};
export declare const PlanFilter$zodSchema: z.ZodType<PlanFilter>;
//# sourceMappingURL=planfilter.d.ts.map