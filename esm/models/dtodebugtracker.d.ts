import * as z from "zod";
import { DtoCustomerLookupResult } from "./dtocustomerlookupresult.js";
import { DtoMeterMatchingResult } from "./dtometermatchingresult.js";
import { DtoPriceLookupResult } from "./dtopricelookupresult.js";
import { DtoSubscriptionLineItemLookupResult } from "./dtosubscriptionlineitemlookupresult.js";
import { FailurePoint } from "./failurepoint.js";
export type DtoDebugTracker = {
    customer_lookup?: DtoCustomerLookupResult | undefined;
    failure_point?: FailurePoint | undefined;
    meter_matching?: DtoMeterMatchingResult | undefined;
    price_lookup?: DtoPriceLookupResult | undefined;
    subscription_line_item_lookup?: DtoSubscriptionLineItemLookupResult | undefined;
};
export declare const DtoDebugTracker$zodSchema: z.ZodType<DtoDebugTracker>;
//# sourceMappingURL=dtodebugtracker.d.ts.map