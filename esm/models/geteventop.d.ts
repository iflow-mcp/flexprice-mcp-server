import * as z from "zod";
import { DtoGetEventByIDResponse } from "./dtogeteventbyidresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetEventRequest = {
    id: string;
};
export declare const GetEventRequest$zodSchema: z.ZodType<GetEventRequest>;
export type GetEventResponse = DtoGetEventByIDResponse | ErrorsErrorResponse;
export declare const GetEventResponse$zodSchema: z.ZodType<GetEventResponse>;
//# sourceMappingURL=geteventop.d.ts.map