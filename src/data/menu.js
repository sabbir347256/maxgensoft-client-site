export const menu = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  {
    key: "services",
    children: [
      { key: "services", href: "/services" },
      { key: "serviceDetails", href: "/service-details" },
    ],
  },
  {
    key: "pages",
    children: [
      {
        key: "shopPage",
        children: [
          { key: "shop", href: "/shop" },
          { key: "shopDetails", href: "/shop-details" },
        ],
      },
      { key: "team", href: "/team" },
      { key: "teamDetails", href: "/team-details" },
      { key: "projects", href: "/projects" },
      { key: "projectDetails", href: "/project-details" },
      { key: "gallery", href: "/gallery" },
      { key: "pricing", href: "/pricing" },
      { key: "faq", href: "/faq" },
      { key: "errorPage", href: "/error-page" },
    ],
  },
  {
    key: "blog",
    children: [
      { key: "blog", href: "/blog" },
      { key: "blogDetails", href: "/blog-details" },
    ],
  },
  { key: "contact", href: "/contact" },
];

