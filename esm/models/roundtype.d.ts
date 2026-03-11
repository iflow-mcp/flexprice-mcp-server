import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const RoundType: {
    readonly Up: "up";
    readonly Down: "down";
};
export type RoundType = ClosedEnum<typeof RoundType>;
export declare const RoundType$zodSchema: z.ZodEnum<{
    up: "up";
    down: "down";
}>;
//# sourceMappingURL=roundtype.d.ts.map