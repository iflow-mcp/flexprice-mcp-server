import * as z from "zod";
export type DtoClonePlanRequest = {
    description?: string | undefined;
    display_order?: number | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
};
export declare const DtoClonePlanRequest$zodSchema: z.ZodType<DtoClonePlanRequest>;
//# sourceMappingURL=dtocloneplanrequest.d.ts.map