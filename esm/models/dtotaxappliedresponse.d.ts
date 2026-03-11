import * as z from "zod";
import { DtoTaxRateResponse } from "./dtotaxrateresponse.js";
import { Status } from "./status.js";
import { TaxRateEntityType } from "./taxrateentitytype.js";
export type DtoTaxAppliedResponse = {
    applied_at?: string | undefined;
    created_at?: string | undefined;
    created_by?: string | undefined;
    currency?: string | undefined;
    entity_id?: string | undefined;
    entity_type?: TaxRateEntityType | undefined;
    environment_id?: string | undefined;
    id?: string | undefined;
    idempotency_key?: string | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    status?: Status | undefined;
    tax_amount?: string | undefined;
    tax_association_id?: string | undefined;
    tax_rate?: DtoTaxRateResponse | undefined;
    tax_rate_id?: string | undefined;
    taxable_amount?: string | undefined;
    tenant_id?: string | undefined;
    updated_at?: string | undefined;
    updated_by?: string | undefined;
};
export declare const DtoTaxAppliedResponse$zodSchema: z.ZodType<DtoTaxAppliedResponse>;
//# sourceMappingURL=dtotaxappliedresponse.d.ts.map