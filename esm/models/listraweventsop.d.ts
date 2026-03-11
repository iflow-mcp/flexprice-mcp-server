import * as z from "zod";
import { DtoGetEventsResponse } from "./dtogeteventsresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type ListRawEventsResponse = DtoGetEventsResponse | ErrorsErrorResponse;
export declare const ListRawEventsResponse$zodSchema: z.ZodType<ListRawEventsResponse>;
//# sourceMappingURL=listraweventsop.d.ts.map