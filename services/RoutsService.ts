export const pageName = (router: any) => {
  if(!router) {
    return undefined;
  }

  const pages: any = {
    "/": "Blog",
    "/[slug]": `Blog: ${ router?.query?.slug || "" }`,
    "/authors": "Authors",
    "/authors/[slug]": `Authors: ${ router?.query?.slug || ""  }`,
  };

  if(pages[router.pathname]) {
    return pages[router.pathname];
  }

  return undefined;
};
