import * as z from "zod";
import { DtoCustomAnalyticItem } from "./dtocustomanalyticitem.js";
import { DtoUsageAnalyticItem } from "./dtousageanalyticitem.js";
export type DtoGetUsageAnalyticsResponse = {
    currency?: string | undefined;
    custom_analytics?: Array<DtoCustomAnalyticItem> | undefined;
    items?: Array<DtoUsageAnalyticItem> | undefined;
    total_cost?: string | undefined;
};
export declare const DtoGetUsageAnalyticsResponse$zodSchema: z.ZodType<DtoGetUsageAnalyticsResponse>;
//# sourceMappingURL=dtogetusageanalyticsresponse.d.ts.map