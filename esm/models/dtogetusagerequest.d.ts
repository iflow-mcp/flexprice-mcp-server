import * as z from "zod";
import { AggregationType } from "./aggregationtype.js";
import { WindowSize } from "./windowsize.js";
export type DtoGetUsageRequest = {
    aggregation_type: AggregationType;
    billing_anchor?: string | undefined;
    bucket_size?: WindowSize | undefined;
    customer_id?: string | undefined;
    end_time?: string | undefined;
    event_name: string;
    external_customer_id?: string | undefined;
    filters?: {
        [k: string]: Array<string>;
    } | undefined;
    group_by_property?: string | undefined;
    multiplier?: string | undefined;
    property_name?: string | undefined;
    start_time?: string | undefined;
    window_size?: WindowSize | undefined;
};
export declare const DtoGetUsageRequest$zodSchema: z.ZodType<DtoGetUsageRequest>;
//# sourceMappingURL=dtogetusagerequest.d.ts.map