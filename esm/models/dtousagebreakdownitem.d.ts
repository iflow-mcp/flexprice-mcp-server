import * as z from "zod";
export type DtoUsageBreakdownItem = {
    cost?: string | undefined;
    event_count?: number | undefined;
    grouped_by?: {
        [k: string]: string;
    } | undefined;
    percentage?: string | undefined;
    usage?: string | undefined;
};
export declare const DtoUsageBreakdownItem$zodSchema: z.ZodType<DtoUsageBreakdownItem>;
//# sourceMappingURL=dtousagebreakdownitem.d.ts.map