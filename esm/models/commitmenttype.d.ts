import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const CommitmentType: {
    readonly Amount: "amount";
    readonly Quantity: "quantity";
};
export type CommitmentType = ClosedEnum<typeof CommitmentType>;
export declare const CommitmentType$zodSchema: z.ZodEnum<{
    quantity: "quantity";
    amount: "amount";
}>;
//# sourceMappingURL=commitmenttype.d.ts.map