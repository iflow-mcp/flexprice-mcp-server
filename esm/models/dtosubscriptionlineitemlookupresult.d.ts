import * as z from "zod";
import { DebugTrackerStatus } from "./debugtrackerstatus.js";
import { DtoMatchedSubscriptionLineItem } from "./dtomatchedsubscriptionlineitem.js";
import { ErrorsErrorResponse } from "./errorserrorresponse.js";
export type DtoSubscriptionLineItemLookupResult = {
    error?: ErrorsErrorResponse | undefined;
    matched_line_items?: Array<DtoMatchedSubscriptionLineItem> | undefined;
    status?: DebugTrackerStatus | undefined;
};
export declare const DtoSubscriptionLineItemLookupResult$zodSchema: z.ZodType<DtoSubscriptionLineItemLookupResult>;
//# sourceMappingURL=dtosubscriptionlineitemlookupresult.d.ts.map