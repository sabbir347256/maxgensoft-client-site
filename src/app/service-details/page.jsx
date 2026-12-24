import ServiceDetailsMain from "@/components/services/ServiceDetailsMain";

export default async function ServiceDetailsPage({ params }) {
  const { id } = await params;
  return <ServiceDetailsMain serviceId={id} />;
}
