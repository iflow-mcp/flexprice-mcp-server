import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
/**
 * provider is the integration provider name (e.g., "stripe", "razorpay")
 */
export declare const Provider: {
    readonly Stripe: "stripe";
    readonly Razorpay: "razorpay";
    readonly Paypal: "paypal";
};
/**
 * provider is the integration provider name (e.g., "stripe", "razorpay")
 */
export type Provider = ClosedEnum<typeof Provider>;
export declare const Provider$zodSchema: z.ZodEnum<{
    stripe: "stripe";
    razorpay: "razorpay";
    paypal: "paypal";
}>;
/**
 * Integration entity mapping for external provider systems
 */
export type DtoIntegrationEntityMapping = {
    id: string;
    provider: Provider;
};
export declare const DtoIntegrationEntityMapping$zodSchema: z.ZodType<DtoIntegrationEntityMapping>;
//# sourceMappingURL=dtointegrationentitymapping.d.ts.map