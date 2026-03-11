import * as z from "zod";
import { DtoCustomerUsageSummaryResponse } from "./dtocustomerusagesummaryresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetCustomerUsageSummaryRequest = {
    customer_id?: string | undefined;
    customer_lookup_key?: string | undefined;
    feature_ids?: Array<string> | undefined;
    feature_lookup_keys?: Array<string> | undefined;
    subscription_ids?: Array<string> | undefined;
};
export declare const GetCustomerUsageSummaryRequest$zodSchema: z.ZodType<GetCustomerUsageSummaryRequest>;
export type GetCustomerUsageSummaryResponse = DtoCustomerUsageSummaryResponse | ErrorsErrorResponse;
export declare const GetCustomerUsageSummaryResponse$zodSchema: z.ZodType<GetCustomerUsageSummaryResponse>;
//# sourceMappingURL=getcustomerusagesummaryop.d.ts.map