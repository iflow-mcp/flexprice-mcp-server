import * as z from "zod";
export type DtoIngestEventRequest = {
    customer_id?: string | undefined;
    event_id?: string | undefined;
    event_name: string;
    external_customer_id: string;
    properties?: {
        [k: string]: string;
    } | undefined;
    source?: string | undefined;
    timestamp?: string | undefined;
};
export declare const DtoIngestEventRequest$zodSchema: z.ZodType<DtoIngestEventRequest>;
//# sourceMappingURL=dtoingesteventrequest.d.ts.map