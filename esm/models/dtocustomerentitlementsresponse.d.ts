import * as z from "zod";
import { DtoAggregatedFeature } from "./dtoaggregatedfeature.js";
export type DtoCustomerEntitlementsResponse = {
    customer_id?: string | undefined;
    features?: Array<DtoAggregatedFeature> | undefined;
};
export declare const DtoCustomerEntitlementsResponse$zodSchema: z.ZodType<DtoCustomerEntitlementsResponse>;
//# sourceMappingURL=dtocustomerentitlementsresponse.d.ts.map