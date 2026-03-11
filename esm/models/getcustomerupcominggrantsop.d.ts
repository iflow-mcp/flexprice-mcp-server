import * as z from "zod";
import { DtoListCreditGrantApplicationsResponse } from "./dtolistcreditgrantapplicationsresponse.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type GetCustomerUpcomingGrantsRequest = {
    id: string;
};
export declare const GetCustomerUpcomingGrantsRequest$zodSchema: z.ZodType<GetCustomerUpcomingGrantsRequest>;
export type GetCustomerUpcomingGrantsResponse = DtoListCreditGrantApplicationsResponse | ErrorsErrorResponse;
export declare const GetCustomerUpcomingGrantsResponse$zodSchema: z.ZodType<GetCustomerUpcomingGrantsResponse>;
//# sourceMappingURL=getcustomerupcominggrantsop.d.ts.map