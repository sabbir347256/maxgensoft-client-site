import { Suspense } from "react";
import ServiceDetailsMain from "@/components/services/ServiceDetailsMain";

export default function ServiceDetailsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <ServiceDetailsMain />
    </Suspense>
  );
}
