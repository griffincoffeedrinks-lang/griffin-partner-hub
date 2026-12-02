export type Partner = {
  id: string;
  slug: string;
  name: string;
  referralCode: string;
  image: string;
};

export const partners: Partner[] = [
 {
  id: "don-drew",
  slug: "don-drew",
  name: "Don Drew",
  referralCode: "GC2501",
  image: "/drew.png",
},
  {
    id: "paulette",
    slug: "paulette",
    name: "Paulette",
    referralCode: "GC2502",
    image: "/paulette.png",
  },
  {
    id: "christina",
    slug: "christina",
    name: "Christina",
    referralCode: "GC2503",
    image: "/christina.png",
  },
  {
    id: "tasha",
    slug: "tasha",
    name: "Tasha",
    referralCode: "GC2504",
    image: "/tasha.png",
  },
  {
    id: "david",
    slug: "david",
    name: "David",
    referralCode: "GC2505",
    image: "/david.png",
  },
  {
    id: "vontae",
    slug: "vontae",
    name: "Vontae",
    referralCode: "GC2506",
    image: "/vontae.png",
  },
  {
    id: "julia",
    slug: "julia",
    name: "Julia",
    referralCode: "GC2507",
    image: "/julia.png",
  },
  {
    id: "rya",
    slug: "rya",
    name: "Rya",
    referralCode: "GC2508",
    image: "/rya.png",
  },
  {
    id: "vuttion",
    slug: "vuttion",
    name: "Vuttion",
    referralCode: "GC2509",
    image: "/vuttion.png",
  },
  {
  id: "q",
  slug: "q",
  name: "Q",
  referralCode: "GC2510",
  image: "/q.png",
},
  {
    id: "imogene",
    slug: "imogene",
    name: "Imogene",
    referralCode: "GC2511",
    image: "/imogene.png",
  },
];

export function getPartnerByReferralCode(
  referralCode: string
): Partner | undefined {
  return partners.find(
    (partner) =>
      partner.referralCode.toUpperCase() ===
      referralCode.toUpperCase()
  );
}

export function getPartnerBySlug(
  slug: string
): Partner | undefined {
  return partners.find(
    (partner) => partner.slug === slug
  );
}