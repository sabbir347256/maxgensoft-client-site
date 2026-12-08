// export const menu = [
//   { key: "home", href: "/" },
//   { key: "about", href: "/" },
//   {
//     key: "services",
//     children: [
//       { key: "services", href: "/" },
//       { key: "serviceDetails", href: "/" },
//     ],
//   },
//   {
//     key: "pages",
//     children: [
//       {
//         key: "shopPage",
//         children: [
//           { key: "shop", href: "/" },
//           { key: "shopDetails", href: "/" },
//         ],
//       },
//       { key: "team", href: "/" },
//       { key: "teamDetails", href: "/" },
//       { key: "projects", href: "/" },
//       { key: "projectDetails", href: "/" },
//       { key: "gallery", href: "/" },
//       { key: "pricing", href: "/" },
//       { key: "faq", href: "/" },
//       { key: "errorPage", href: "/" },
//     ],
//   },
//   {
//     key: "blog",
//     children: [
//       { key: "blog", href: "/" },
//       { key: "blogDetails", href: "/" },
//     ],
//   },
//   { key: "contact", href: "/" },
// ];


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
