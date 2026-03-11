import * as z from "zod";
import { DtoEvent } from "./dtoevent.js";
export type DtoGetEventsResponse = {
    events?: Array<DtoEvent> | undefined;
    has_more?: boolean | undefined;
    iter_first_key?: string | undefined;
    iter_last_key?: string | undefined;
    offset?: number | undefined;
    total_count?: number | undefined;
};
export declare const DtoGetEventsResponse$zodSchema: z.ZodType<DtoGetEventsResponse>;
//# sourceMappingURL=dtogeteventsresponse.d.ts.map