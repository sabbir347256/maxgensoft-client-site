import TeamDetailsMain from "@/components/team/TeamDetailsMain";
import { Suspense } from "react";

export default function TeamDetailsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <TeamDetailsMain />
    </Suspense>
  );
}