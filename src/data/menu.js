export const menu = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  {
    title: "Services",
    children: [
      { title: "Services", href: "/services" },
      { title: "Service Details", href: "/service-details" },
    ],
  },
  {
    title: "Pages",
    children: [
      {
        title: "Shop Page",
        children: [
          { title: "Shop", href: "/shop" },
          { title: "Shop Details", href: "/shop-details" },
        ],
      },
      { title: "Team", href: "/team" },
      { title: "Team Details", href: "/team-details" },
      { title: "Projects", href: "/projects" },
      { title: "Project Details", href: "/project-details" },
      { title: "Gallery", href: "/gallery" },
      { title: "Pricing", href: "/pricing" },
      { title: "Faq", href: "/faq" },
      { title: "Error Page", href: "/error-page" },
    ],
  },
  {
    title: "Blog",
    children: [
      { title: "Blog", href: "/blog" },
      { title: "Blog Details", href: "/blog-details" },
    ],
  },
  { title: "Contact Us", href: "/contact" },
];
