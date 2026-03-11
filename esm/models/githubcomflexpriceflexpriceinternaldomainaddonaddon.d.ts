import * as z from "zod";
import { AddonType } from "./addontype.js";
import { Status } from "./status.js";
export type GithubComFlexpriceFlexpriceInternalDomainAddonAddon = {
    created_at?: string | undefined;
    created_by?: string | undefined;
    description?: string | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: any;
    } | undefined;
    name?: string | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    type?: AddonType | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const GithubComFlexpriceFlexpriceInternalDomainAddonAddon$zodSchema: z.ZodType<GithubComFlexpriceFlexpriceInternalDomainAddonAddon>;
//# sourceMappingURL=githubcomflexpriceflexpriceinternaldomainaddonaddon.d.ts.map