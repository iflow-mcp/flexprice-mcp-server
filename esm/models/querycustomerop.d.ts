import * as z from "zod";
import { DtoListCustomersResponse } from "./dtolistcustomersresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type QueryCustomerResponse = DtoListCustomersResponse | ErrorsErrorResponse;
export declare const QueryCustomerResponse$zodSchema: z.ZodType<QueryCustomerResponse>;
//# sourceMappingURL=querycustomerop.d.ts.map