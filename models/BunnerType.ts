interface IBunnerData {
  title: string
  linkTo: string
  image: string
}

export const bunnerData: IBunnerData = {
  title: "AlphaGuilty twitter space with KOL's about 2023 trends. Friday, January 6th.",
  linkTo: `${ process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN }/events/twitterspace2`,
  image: "/images/bunner/bear2.png",
};

export const bunnerDayEnd = "2023-01-07";
