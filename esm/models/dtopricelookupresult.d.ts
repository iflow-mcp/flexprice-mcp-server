import * as z from "zod";
import { DebugTrackerStatus } from "./debugtrackerstatus.js";
import { DtoMatchedPrice } from "./dtomatchedprice.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type DtoPriceLookupResult = {
    error?: ErrorsErrorResponse | undefined;
    matched_prices?: Array<DtoMatchedPrice> | undefined;
    status?: DebugTrackerStatus | undefined;
};
export declare const DtoPriceLookupResult$zodSchema: z.ZodType<DtoPriceLookupResult>;
//# sourceMappingURL=dtopricelookupresult.d.ts.map