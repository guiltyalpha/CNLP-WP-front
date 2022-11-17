import { useState  } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";

import { client } from "@utils";
import {
  GET_PAGE_SEO,
  GET_POSTS_BY_TAGS,
  GET_TAGS,
  GET_POSTS_BY_CATEGORY,
  GET_AUTHORS,
} from "@queries";
import {
  ITagItem,
  IAuthorItem,
  IPostItem,
  IPageSEO,
} from "@models";
import {
  HeroSection,
  HighlightsSection,
  TagsSection,
  AuthorsSection,
  PostsSection,
  Button,
  Loader,
} from "@components";

import st from "@styles/pages/blog/blog.module.css";

const POSTS_PER_PAGE = 10;

export const getServerSideProps = async (context: any) => {
  const { query } = context;
  const { tags } = query;

  try {
    const { data: pageSeoResponse } = await client.query({
      query: GET_PAGE_SEO,
      variables: {
        name: "blog",
      }
    });

    const { data: postsResponse } = await client.query({
      query: GET_POSTS_BY_TAGS,
      variables: {
        tags,
        offset: 0,
        size: POSTS_PER_PAGE,
      }
    });

    const { data: featuredResponse } = await client.query({
      query: GET_POSTS_BY_CATEGORY,
      variables: {
        categoryName: "Featured",
        offset: 0,
        size: 3,
      }
    });

    const { data: highlightResponse } = await client.query({
      query: GET_POSTS_BY_CATEGORY,
      variables: {
        categoryName: "Highlighted",
        offset: 0,
        size: 3,
      }
    });

    const { data: tagsResponse } = await client.query({
      query: GET_TAGS,
    });

    const { data: authorsResponse } = await client.query({
      query: GET_AUTHORS,
    });

    let tagsD: ITagItem[] = [];

    if(tagsResponse.tags.nodes) {
      tagsD = tagsResponse.tags.nodes.map((tag: any, it: number) => ({
        id: it,
        selectStatus: tags ? tags.toLowerCase().includes(tag.slug.toLowerCase()) : false,
        slug: tag.slug,
        title: tag.name,
      }));
    }

    let pages = null;
    if(postsResponse.posts?.pageInfo?.offsetPagination?.total && postsResponse.posts.pageInfo.offsetPagination.total > POSTS_PER_PAGE ) {
      pages = Math.ceil(postsResponse.posts.pageInfo.offsetPagination.total / POSTS_PER_PAGE);
    }

    let authorsData: IAuthorItem[] = [];

    if(authorsResponse.customAuthors.nodes) {
      authorsData = authorsResponse.customAuthors.nodes.sort((a: IAuthorItem, b: IAuthorItem) => {
        const aC = a.posts.pageInfo.offsetPagination.total;
        const bC = b.posts.pageInfo.offsetPagination.total;

        // @ts-ignore
        if (aC < bC) {
          return 1;
        }

        // @ts-ignore
        if (aC > bC) {
          return -1;
        }

        return 0;
      });
    }

    return {
      props: {
        postsData: postsResponse.posts.nodes,
        postsPages: pages,
        seoData: pageSeoResponse.pages.nodes,
        heroItems: featuredResponse.posts.nodes,
        highlightItems: highlightResponse.posts.nodes,
        authorsData: authorsData,
        tagsData: tagsD,
      }
    };
  } catch (error) {
    return { notFound: true };
  }
};

type Props = {
  authorsData: IAuthorItem[]
  postsData: IPostItem[]
  seoData: IPageSEO[]
  tagsData: ITagItem[]
  heroItems: IPostItem[]
  highlightItems: IPostItem[]
  postsPages: number
}

const Blog: NextPage<Props> = ({
  postsData,
  postsPages,
  heroItems,
  highlightItems,
  authorsData,
  tagsData,
  seoData,
}: Props) => {
  const router = useRouter();
  const [loaded, setLoaded] = useState(true);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [posts, setPosts] = useState<IPostItem[]>(postsData);
  const [totalPages, setTotalPages] = useState<number | null>(postsPages);
  const [tags, setTags] = useState<ITagItem[]>(tagsData);

  const fetchPostsByTags = async (updatedTags: ITagItem[]) => {
    setTags(updatedTags);
    setLoaded(false);

    const activeTags = updatedTags.filter((tag: ITagItem) => (tag.selectStatus));
    const tagsQuery = activeTags.map((tag: ITagItem) => tag.slug.toLocaleLowerCase()).join(",");

    const { data: postsResponse } = await client.query({
      query: GET_POSTS_BY_TAGS,
      variables: {
        tags: tagsQuery,
        offset: 0,
        size: POSTS_PER_PAGE,
      }
    });

    const queryString = tagsQuery.length > 0 ? `/blog?tags=${ tagsQuery }` : "/blog";

    router.push(queryString, undefined, { shallow: true });
    setTotalPages(Math.ceil(postsResponse.posts.pageInfo.offsetPagination.total / POSTS_PER_PAGE));
    setCurrentPage(1);
    setPosts(postsResponse.posts.nodes);
    setLoaded(true);
  };

  const fetchNextPosts = async () => {
    setLoaded(false);
    const page = currentPage + 1;

    const activeTags = tags.filter((tag: ITagItem) => (tag.selectStatus));
    const tagsQuery = activeTags.map((tag: ITagItem) => tag.slug.toLocaleLowerCase()).join(",");

    const { data: postsResponse } = await client.query({
      query: GET_POSTS_BY_TAGS,
      variables: {
        tags: tagsQuery,
        offset: (page - 1) * POSTS_PER_PAGE,
        size: POSTS_PER_PAGE,
      }
    });

    const queryString = tagsQuery.length > 0 ? `/blog?tags=${tagsQuery}` : "/blog";

    router.push(queryString, undefined, { shallow: true });
    setTotalPages(Math.ceil(postsResponse.posts.pageInfo.offsetPagination.total / POSTS_PER_PAGE));
    setCurrentPage(page);
    setPosts([...posts, ...postsResponse.posts.nodes]);
    setLoaded(true);
  };

  return (
    <>
      <Head>
        <title>{ seoData[0].seo.title }</title>
        <meta name="description" content={ seoData[0].seo.metaDesc } />
        <meta name="keywords" content={ seoData[0].seo.metaKeywords } />

        <meta property="og:title" content={ seoData[0].seo.title } />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={ seoData[0].featuredImage?.node?.sourceUrl || "" } />
        <meta property="og:url" content={ seoData[0].seo.opengraphUrl } />
        <meta property="og:description" content={ seoData[0].seo.metaDesc } />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={ seoData[0].seo.title } />
        <meta name="twitter:description" content={ seoData[0].seo.metaDesc } />
        <meta name="twitter:image" content={ seoData[0].featuredImage?.node?.sourceUrl || "" } />

        <link rel="icon" href="/favicon.ico" />
      </Head>

      <section className={ st.wrapper }>
        <div className="c-wrap">
          <Box
            mt={ { xs: 3, sm: 5 } }
            mb={ 5 }
          >
            <Box
              component="h1"
              className="c-font-32-38 c-md-font-48-56 c-fw-500 c-font-color"
              mb={ 3 }
            >Blog</Box>

            { heroItems && heroItems.length > 0 && (
              <Box mb={ 5 }>
                <HeroSection data={ heroItems }/>
              </Box>
            ) }

            { highlightItems && highlightItems.length > 0 && (
              <Box mb={ 5 } mr={ { xs: -2, sm: -3, md: 0 } }>
                <HighlightsSection data={ highlightItems }/>
              </Box>
            ) }

            <section className={ st["posts-wrapp"] }>
              { postsData && postsData.length > 0 && (
                <Box
                  className={ st.posts }
                  component="section"
                  mb={ { xs: 5, md: 0 } }
                >
                  { !loaded && (
                    <Loader backgroundColor="rgb(16 19 19 / 10%)"/>
                  ) }

                  <PostsSection data={ posts }/>

                  { totalPages && currentPage < totalPages && (
                    <Box
                      component="footer"
                      className={ st.footer }
                      mt={ 3 }
                      mb={ 1 }
                    >
                      <Button
                        style="secondary"
                        loading={ !loaded }
                        disabled={ !loaded }
                        onClick={ fetchNextPosts }
                      >
                        <>
                          Show next { POSTS_PER_PAGE }
                        </>
                      </Button>
                    </Box>
                  ) }
                </Box>
              ) }

              { tags.length > 0 && (
                <Box
                  className={ st.tags }
                  component="section"
                  mb={ { xs: 1.5 } }
                >
                  <Box className={ st["tags-desctop"] }>
                    <TagsSection
                      title="Tags"
                      type="active"
                      tags={ tags }
                      setActiveTags={ fetchPostsByTags }
                    />
                  </Box>

                  <Box className={ st["tags-mobile"] }>
                    <TagsSection
                      title="Tags"
                      type="active-slide"
                      tags={ tags }
                      setActiveTags={ fetchPostsByTags }
                    />
                  </Box>
                </Box>
              ) }

              { authorsData.length > 0 && (
                <Box
                  className={ st.authors }
                  component="section"
                >
                  <AuthorsSection authors={ authorsData }/>
                </Box>
              ) }
            </section>
          </Box>
        </div>
      </section>
    </>
  );
};

export default Blog;
