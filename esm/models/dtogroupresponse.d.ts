import * as z from "zod";
export type DtoGroupResponse = {
    created_at?: string | undefined;
    entity_ids?: Array<string> | undefined;
    entity_type?: string | undefined;
    id?: string | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    status?: string | undefined;
    updated_at?: string | undefined;
};
export declare const DtoGroupResponse$zodSchema: z.ZodType<DtoGroupResponse>;
//# sourceMappingURL=dtogroupresponse.d.ts.map