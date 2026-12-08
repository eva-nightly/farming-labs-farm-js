import { CROPS } from "../../../server/crops";

// @uxid examples/custom-renderer/src/app/api/crops/route::GET
export function GET() {
  return Response.json({ crops: CROPS, renderer: "leaf" });
}
