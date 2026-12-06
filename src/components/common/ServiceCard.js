import Button from "@/shared/Button";

const ServiceCard = ({ service }) => {
  const Icon = service.icon;
  return (
    <div className="rounded-xl bg-white p-6 text-center shadow-lg transition-transform duration-300 hover:-translate-y-2">
      <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-soft text-primary">
        <Icon size={30} />
      </div>
      <h3 className="mb-2 text-lg font-bold text-navy">{service.title}</h3>
      <p className="mb-5 text-sm leading-relaxed">{service.text}</p>
      <Button href="/service-details" variant="outline" className="!px-4 !py-2 text-xs">Read More</Button>
    </div>
  );
};

export default ServiceCard;
