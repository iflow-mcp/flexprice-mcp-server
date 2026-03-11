import * as z from "zod";
export type DtoEvent = {
    customer_id?: string | undefined;
    environment_id?: string | undefined;
    event_name?: string | undefined;
    external_customer_id?: string | undefined;
    id?: string | undefined;
    properties?: {
        [k: string]: any;
    } | undefined;
    source?: string | undefined;
    timestamp?: string | undefined;
};
export declare const DtoEvent$zodSchema: z.ZodType<DtoEvent>;
//# sourceMappingURL=dtoevent.d.ts.map