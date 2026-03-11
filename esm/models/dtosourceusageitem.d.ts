import * as z from "zod";
export type DtoSourceUsageItem = {
    cost?: string | undefined;
    event_count?: number | undefined;
    percentage?: string | undefined;
    source?: string | undefined;
    usage?: string | undefined;
};
export declare const DtoSourceUsageItem$zodSchema: z.ZodType<DtoSourceUsageItem>;
//# sourceMappingURL=dtosourceusageitem.d.ts.map