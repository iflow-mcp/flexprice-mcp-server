import * as z from "zod";
import { AlertSettings } from "./alertsettings.js";
import { FeatureType } from "./featuretype.js";
import { GroupGroup } from "./groupgroup.js";
import { ReportingUnit } from "./reportingunit.js";
import { Status } from "./status.js";
export type GithubComFlexpriceFlexpriceInternalDomainFeatureFeature = {
    alert_settings?: AlertSettings | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    description?: string | undefined;
    environment_id?: string | undefined;
    group?: GroupGroup | undefined;
    group_id?: string | undefined;
    id?: string | undefined;
    lookup_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    meter_id?: string | undefined;
    name?: string | undefined;
    reporting_unit?: ReportingUnit | undefined;
    status?: Status | undefined;
    tenant_id?: string | undefined;
    type?: FeatureType | undefined;
    unit_plural?: string | undefined;
    unit_singular?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const GithubComFlexpriceFlexpriceInternalDomainFeatureFeature$zodSchema: z.ZodType<GithubComFlexpriceFlexpriceInternalDomainFeatureFeature>;
//# sourceMappingURL=githubcomflexpriceflexpriceinternaldomainfeaturefeature.d.ts.map