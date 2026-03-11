import * as z from "zod";
import { WindowSize } from "./windowsize.js";
export type DtoGetUsageByMeterRequest = {
    billing_anchor?: string | undefined;
    bucket_size?: WindowSize | undefined;
    customer_id?: string | undefined;
    end_time?: string | undefined;
    external_customer_id?: string | undefined;
    filters?: {
        [k: string]: Array<string>;
    } | undefined;
    meter_id: string;
    start_time?: string | undefined;
    window_size?: WindowSize | undefined;
};
export declare const DtoGetUsageByMeterRequest$zodSchema: z.ZodType<DtoGetUsageByMeterRequest>;
//# sourceMappingURL=dtogetusagebymeterrequest.d.ts.map