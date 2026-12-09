export const company = {
  name: "Apollo Global Academy",
  website: "https://www.apolloglobalacademy.com/",
  contact: "https://www.apolloglobalacademy.com/aga-contact-us/",
  email: "enquiry@apolloglobalacademy.com",
  phone: "+65 6661 0683",
  phoneHref: "tel:+6566610683",
};
export const corporateLinks = [
  {
    label: "About Us",
    href: "https://www.apolloglobalacademy.com/aga-about-us/",
  },
  {
    label: "Training & Courses",
    href: "https://www.apolloglobalacademy.com/aga-drone-courses/",
  },
  { label: "News", href: "https://www.apolloglobalacademy.com/aga-news/" },
  { label: "Blog", href: "https://www.apolloglobalacademy.com/blog/" },
  { label: "FAQ", href: "https://www.apolloglobalacademy.com/aga-faq/" },
];
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
