import * as z from "zod";
import { Status } from "./status.js";
export type GithubComFlexpriceFlexpriceInternalDomainPlanPlan = {
    created_at?: string | undefined;
    created_by?: string | undefined;
    description?: string | undefined;
    display_order?: number | undefined;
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
export declare const GithubComFlexpriceFlexpriceInternalDomainPlanPlan$zodSchema: z.ZodType<GithubComFlexpriceFlexpriceInternalDomainPlanPlan>;
//# sourceMappingURL=githubcomflexpriceflexpriceinternaldomainplanplan.d.ts.map