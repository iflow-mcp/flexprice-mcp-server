import * as z from "zod";
export type DtoCreatePlanRequest = {
    description?: string | undefined;
    display_order?: number | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name: string;
};
export declare const DtoCreatePlanRequest$zodSchema: z.ZodType<DtoCreatePlanRequest>;
//# sourceMappingURL=dtocreateplanrequest.d.ts.map