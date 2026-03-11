import * as z from "zod";
import { GroupEntityType } from "./groupentitytype.js";
import { Status } from "./status.js";
export type GroupGroup = {
    created_at?: string | undefined;
    created_by?: string | undefined;
    entity_type?: GroupEntityType | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const GroupGroup$zodSchema: z.ZodType<GroupGroup>;
//# sourceMappingURL=groupgroup.d.ts.map