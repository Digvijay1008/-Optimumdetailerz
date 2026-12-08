export const siteConfig = {
  name: "Optimum Detailerz",
  tagline: "WITHOUT THE NOISE",
  subtagline: "Perfection begins where the showroom ends.",
  description:
    "Premium automotive detailing, multi-stage paint correction, ceramic/graphene coatings, and paint protection film in Chembur East, Mumbai.",
  location: {
    address:
      "Adjacent to Mysore Colony, Duleep Singh Marg / RCF Road, Vashi Gaon",
    area: "Chembur East",
    city: "Mumbai",
    pincode: "400074",
    country: "India",
  },
  contact: {
    phone: "+91 97 95 699 699",
    phoneRaw: "+919795699699",
    email: "optimumdetailerz@gmail.com",
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "Philosophy", href: "#philosophy" },
    { label: "Contact", href: "#contact" },
  ],
} as const;
