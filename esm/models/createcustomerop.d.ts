import * as z from "zod";
import { DtoCustomerResponse } from "./dtocustomerresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type CreateCustomerResponse = DtoCustomerResponse | ErrorsErrorResponse;
export declare const CreateCustomerResponse$zodSchema: z.ZodType<CreateCustomerResponse>;
//# sourceMappingURL=createcustomerop.d.ts.map