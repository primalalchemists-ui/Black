import { getPayload } from "payload";
import config from "@payload-config";
import type { ReservationSetting } from "@/payload-types";

export const dynamic = "force-dynamic";

const publicFields = { enabled: true, disabledMessage: true, pricePerHour: true } as const;

export async function GET() {
  const payload = await getPayload({ config });
  const { billiard, bowling } = await payload.findGlobal({
    slug: "reservation-settings",
    depth: 0,
    select: { billiard: publicFields, bowling: publicFields },
  });

  return Response.json(
    {
      billiard: publicActivity(billiard, 50),
      bowling: publicActivity(bowling, 120),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}

function publicActivity(section: ReservationSetting["billiard" | "bowling"], defaultPrice: number) {
  return {
    enabled: section?.enabled ?? true,
    disabledMessage: section?.disabledMessage ?? null,
    pricePerHour: section?.pricePerHour ?? defaultPrice,
  };
}
