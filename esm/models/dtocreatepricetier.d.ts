import * as z from "zod";
export type DtoCreatePriceTier = {
    flat_amount?: string | undefined;
    unit_amount: string;
    up_to?: number | undefined;
};
export declare const DtoCreatePriceTier$zodSchema: z.ZodType<DtoCreatePriceTier>;
//# sourceMappingURL=dtocreatepricetier.d.ts.map