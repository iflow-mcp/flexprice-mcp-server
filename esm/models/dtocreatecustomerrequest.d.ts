import * as z from "zod";
import { DtoIntegrationEntityMapping } from "./dtointegrationentitymapping.js";
import { DtoTaxRateOverride } from "./dtotaxrateoverride.js";
/**
 * Request object for creating a new customer in the system
 */
export type DtoCreateCustomerRequest = {
    address_city?: string | undefined;
    address_country?: string | undefined;
    address_line1?: string | undefined;
    address_line2?: string | undefined;
    address_postal_code?: string | undefined;
    address_state?: string | undefined;
    email?: string | undefined;
    external_id: string;
    integration_entity_mapping?: Array<DtoIntegrationEntityMapping> | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    parent_customer_external_id?: string | undefined;
    parent_customer_id?: string | undefined;
    skip_onboarding_workflow?: boolean | undefined;
    tax_rate_overrides?: Array<DtoTaxRateOverride> | undefined;
};
export declare const DtoCreateCustomerRequest$zodSchema: z.ZodType<DtoCreateCustomerRequest>;
//# sourceMappingURL=dtocreatecustomerrequest.d.ts.map