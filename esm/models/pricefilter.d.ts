import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
import { FilterCondition } from "./filtercondition.js";
import { PriceEntityType } from "./priceentitytype.js";
import { Status } from "./status.js";
export declare const PriceFilterOrder: {
    readonly Asc: "asc";
    readonly Desc: "desc";
};
export type PriceFilterOrder = ClosedEnum<typeof PriceFilterOrder>;
export declare const PriceFilterOrder$zodSchema: z.ZodEnum<{
    asc: "asc";
    desc: "desc";
}>;
export type PriceFilter = {
    allow_expired_prices?: boolean | undefined;
    end_time?: string | undefined;
    entity_ids?: Array<string> | undefined;
    entity_type?: PriceEntityType | undefined;
    expand?: string | undefined;
    filters?: Array<FilterCondition> | undefined;
    limit?: number | undefined;
    meter_ids?: Array<string> | undefined;
    offset?: number | undefined;
    order?: PriceFilterOrder | undefined;
    parent_price_id?: string | undefined;
    plan_ids?: Array<string> | undefined;
    price_ids?: Array<string> | undefined;
    sort?: string | undefined;
    start_date_lt?: string | undefined;
    start_time?: string | undefined;
    status?: Status | undefined;
    subscription_id?: string | undefined;
};
export declare const PriceFilter$zodSchema: z.ZodType<PriceFilter>;
//# sourceMappingURL=pricefilter.d.ts.map