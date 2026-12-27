import { Suspense } from "react";
import ServiceDetailsMain from "@/components/services/ServiceDetailsMain";

export async function generateStaticParams() {
  try {
    const res = await fetch("https://maxapi.subscribebd.com/api/v1/services");
    const data = await res.json();
    const services = data?.data || data || [];

    const params = services
      .map((item) => ({
        id: String(item?._id || item?.id || item?.slug || "").trim(),
      }))
      .filter((item) => item.id.length > 0);

    return params.length > 0 ? params : [{ id: "1" }];
  } catch {
    return [{ id: "1" }];
  }
}

export default async function ServiceDetailsPage({ params }) {
  const { id } = await params;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ServiceDetailsMain serviceId={id} />
    </Suspense>
  );
}
