import * as z from "zod";
export type DtoUpdatePlanRequest = {
    description?: string | undefined;
    display_order?: number | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
};
export declare const DtoUpdatePlanRequest$zodSchema: z.ZodType<DtoUpdatePlanRequest>;
//# sourceMappingURL=dtoupdateplanrequest.d.ts.map