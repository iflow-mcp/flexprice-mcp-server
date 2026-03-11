import * as z from "zod";
import { Status } from "./status.js";
import { TaxRateScope } from "./taxratescope.js";
import { TaxRateStatus } from "./taxratestatus.js";
import { TaxRateType } from "./taxratetype.js";
export type DtoTaxRateResponse = {
    code?: string | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    description?: string | undefined;
    environment_id?: string | undefined;
    fixed_value?: string | undefined;
    id?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    percentage_value?: string | undefined;
    scope?: TaxRateScope | undefined;
    status?: Status | undefined;
    tax_rate_status?: TaxRateStatus | undefined;
    tax_rate_type?: TaxRateType | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoTaxRateResponse$zodSchema: z.ZodType<DtoTaxRateResponse>;
//# sourceMappingURL=dtotaxrateresponse.d.ts.map