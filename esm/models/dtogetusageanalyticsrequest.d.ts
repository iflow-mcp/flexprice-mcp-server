import * as z from "zod";
import { WindowSize } from "./windowsize.js";
export type DtoGetUsageAnalyticsRequest = {
    end_time?: string | undefined;
    expand?: Array<string> | undefined;
    external_customer_id: string;
    feature_ids?: Array<string> | undefined;
    group_by?: Array<string> | undefined;
    property_filters?: {
        [k: string]: Array<string>;
    } | undefined;
    sources?: Array<string> | undefined;
    start_time?: string | undefined;
    window_size?: WindowSize | undefined;
};
export declare const DtoGetUsageAnalyticsRequest$zodSchema: z.ZodType<DtoGetUsageAnalyticsRequest>;
//# sourceMappingURL=dtogetusageanalyticsrequest.d.ts.map