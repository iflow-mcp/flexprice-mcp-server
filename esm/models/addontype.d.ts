import * as z from "zod";
import { ClosedEnum } from "../types/enums.js";
export declare const AddonType: {
    readonly Onetime: "onetime";
    readonly MultipleInstance: "multiple_instance";
};
export type AddonType = ClosedEnum<typeof AddonType>;
export declare const AddonType$zodSchema: z.ZodEnum<{
    onetime: "onetime";
    multiple_instance: "multiple_instance";
}>;
//# sourceMappingURL=addontype.d.ts.map