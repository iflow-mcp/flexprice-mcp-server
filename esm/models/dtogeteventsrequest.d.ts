import * as z from "zod";
export type DtoGetEventsRequest = {
    end_time?: string | undefined;
    event_id?: string | undefined;
    event_name?: string | undefined;
    external_customer_id?: string | undefined;
    iter_first_key?: string | undefined;
    iter_last_key?: string | undefined;
    offset?: number | undefined;
    order?: string | undefined;
    page_size?: number | undefined;
    property_filters?: {
        [k: string]: Array<string>;
    } | undefined;
    sort?: string | undefined;
    source?: string | undefined;
    start_time?: string | undefined;
};
export declare const DtoGetEventsRequest$zodSchema: z.ZodType<DtoGetEventsRequest>;
//# sourceMappingURL=dtogeteventsrequest.d.ts.map