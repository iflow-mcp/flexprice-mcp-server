import * as z from "zod";
import { MeterMeter } from "./metermeter.js";
export type DtoMatchedMeter = {
    event_name?: string | undefined;
    meter?: MeterMeter | undefined;
    meter_id?: string | undefined;
};
export declare const DtoMatchedMeter$zodSchema: z.ZodType<DtoMatchedMeter>;
//# sourceMappingURL=dtomatchedmeter.d.ts.map