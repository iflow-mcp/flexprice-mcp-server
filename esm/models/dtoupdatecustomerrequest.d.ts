import * as z from "zod";
import { DtoIntegrationEntityMapping } from "./dtointegrationentitymapping.js";
/**
 * Request object for updating an existing customer. All fields are optional - only provided fields will be updated
 */
export type DtoUpdateCustomerRequest = {
    address_city?: string | undefined;
    address_country?: string | undefined;
    address_line1?: string | undefined;
    address_line2?: string | undefined;
    address_postal_code?: string | undefined;
    address_state?: string | undefined;
    email?: string | undefined;
    external_id?: string | undefined;
    integration_entity_mapping?: Array<DtoIntegrationEntityMapping> | undefined;
    metadata?: {
        [k: string]: string;
    } | undefined;
    name?: string | undefined;
    parent_customer_external_id?: string | undefined;
    parent_customer_id?: string | undefined;
};
export declare const DtoUpdateCustomerRequest$zodSchema: z.ZodType<DtoUpdateCustomerRequest>;
//# sourceMappingURL=dtoupdatecustomerrequest.d.ts.map