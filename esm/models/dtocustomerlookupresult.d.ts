import * as z from "zod";
import { DebugTrackerStatus } from "./debugtrackerstatus.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
import { GithubComFlexpriceFlexpriceInternalDomainCustomerCustomer } from "./githubcomflexpriceflexpriceinternaldomaincustomercustomer.js";
export type DtoCustomerLookupResult = {
    customer?: GithubComFlexpriceFlexpriceInternalDomainCustomerCustomer | undefined;
    error?: ErrorsErrorResponse | undefined;
    status?: DebugTrackerStatus | undefined;
};
export declare const DtoCustomerLookupResult$zodSchema: z.ZodType<DtoCustomerLookupResult>;
//# sourceMappingURL=dtocustomerlookupresult.d.ts.map