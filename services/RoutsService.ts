export const pageName = (router: any) => {
  const pages: any = {
    "": "Blog",
    "/[slug]": `Blog: ${ router.query.slug }`,
    authors: "Authors",
  };

  console.log(pages[router.pathName]);

  // if(pages[router.pathName]) {
  //   return pages[router.pathName];
  // }

  // const pathArr = pathName.split("/");

  // if(pathArr[1] === "project") {
  //   return `Project: ${ pathArr[2] }`;
  // }

  // if(pathArr[1] === "whitelisting") {
  //   return `Whitelisting: ${ pathArr[2] }`;
  // }

  // if(pathArr[1] === "event") {
  //   return `Event: ${ pathArr[2] }`;
  // }

  // if(pathArr[1] === "loyalty") {
  //   return `Loyalty: ${ pathArr[2] }`;
  // }

  return undefined;
};
