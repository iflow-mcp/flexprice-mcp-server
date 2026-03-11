import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
import { FilterCondition } from "./filtercondition.js";
import { SortCondition } from "./sortcondition.js";
import { Status } from "./status.js";
export declare const CustomerFilterOrder: {
    readonly Asc: "asc";
    readonly Desc: "desc";
};
export type CustomerFilterOrder = ClosedEnum<typeof CustomerFilterOrder>;
export declare const CustomerFilterOrder$zodSchema: z.ZodEnum<{
    asc: "asc";
    desc: "desc";
}>;
export type CustomerFilter = {
    customer_ids?: Array<string> | undefined;
    email?: string | undefined;
    end_time?: string | undefined;
    expand?: string | undefined;
    external_id?: string | undefined;
    external_ids?: Array<string> | undefined;
    filters?: Array<FilterCondition> | undefined;
    limit?: number | undefined;
    offset?: number | undefined;
    order?: CustomerFilterOrder | undefined;
    parent_customer_ids?: Array<string> | undefined;
    sort?: Array<SortCondition> | undefined;
    start_time?: string | undefined;
    status?: Status | undefined;
};
export declare const CustomerFilter$zodSchema: z.ZodType<CustomerFilter>;
//# sourceMappingURL=customerfilter.d.ts.map