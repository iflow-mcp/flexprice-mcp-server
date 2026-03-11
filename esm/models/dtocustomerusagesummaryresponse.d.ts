import * as z from "zod";
import { DtoBillingPeriodInfo } from "./dtobillingperiodinfo.js";
import { DtoFeatureUsageSummary } from "./dtofeatureusagesummary.js";
import { PaginationResponse } from "./paginationresponse.js";
export type DtoCustomerUsageSummaryResponse = {
    customer_id?: string | undefined;
    features?: Array<DtoFeatureUsageSummary> | undefined;
    pagination?: PaginationResponse | undefined;
    period?: DtoBillingPeriodInfo | undefined;
};
export declare const DtoCustomerUsageSummaryResponse$zodSchema: z.ZodType<DtoCustomerUsageSummaryResponse>;
//# sourceMappingURL=dtocustomerusagesummaryresponse.d.ts.map