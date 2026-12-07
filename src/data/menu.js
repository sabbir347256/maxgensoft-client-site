export const menu = [
  { key: "home", href: "/" },
  { key: "about", href: "/" },
  {
    key: "services",
    children: [
      { key: "services", href: "/" },
      { key: "serviceDetails", href: "/" },
    ],
  },
  {
    key: "pages",
    children: [
      {
        key: "shopPage",
        children: [
          { key: "shop", href: "/" },
          { key: "shopDetails", href: "/" },
        ],
      },
      { key: "team", href: "/" },
      { key: "teamDetails", href: "/" },
      { key: "projects", href: "/" },
      { key: "projectDetails", href: "/" },
      { key: "gallery", href: "/" },
      { key: "pricing", href: "/" },
      { key: "faq", href: "/" },
      { key: "errorPage", href: "/" },
    ],
  },
  {
    key: "blog",
    children: [
      { key: "blog", href: "/" },
      { key: "blogDetails", href: "/" },
    ],
  },
  { key: "contact", href: "/" },
];
