import { useState  } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import type { NextPage } from "next";
import Head from "next/head";
import { useRouter } from "next/router";

import { client } from "@utils";
import {
  GET_POSTS_BY_TAGS,
  GET_TAGS, GET_POSTS_BY_CATEGORY,
  GET_AUTHORS,
} from "@queries";
import {
  ITagItem,
  IAuthorItem,
  IPostItem,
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
  context.res.setHeader(
    "Cache-Control",
    "public, s-maxage=10, stale-while-revalidate=59"
  );

  const { query } = context;
  const { tags } = query;

  try {
    const { data: postsResponse } = await client.query({
      query: GET_POSTS_BY_TAGS,
      variables: {
        tags,
        offset: 0,
        size: POSTS_PER_PAGE,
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

    const { data: featuredResponse } = await client.query({
      query: GET_POSTS_BY_CATEGORY,
      variables: {
        categoryName: "Featured",
        offset: 0,
        size: 3,
      }
    });

    const { data: tagsResponse } = await client.query({
      query: GET_TAGS,
    });

    const { data: authorsResponse } = await client.query({
      query: GET_AUTHORS,
      variables: {
        offset: 0,
        size: 5,
      }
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

    return {
      props: {
        authorsData: authorsResponse.users.nodes,
        postsData: postsResponse.posts.nodes,
        tagsData: tagsD,
        postsPages: pages,
        heroItems: featuredResponse.posts.nodes,
        highlightItems: highlightResponse.posts.nodes,
      }
    };
  } catch (error) {
    return { notFound: true };
  }
};

type Props = {
  authorsData: IAuthorItem[]
  postsData: IPostItem[]
  tagsData: ITagItem[]
  heroItems: IPostItem[]
  highlightItems: IPostItem[]
  postsPages: number
}

const Blog: NextPage<Props> = ({
  authorsData,
  postsData,
  tagsData,
  heroItems,
  highlightItems,
  postsPages,
}: Props) => {
  const router = useRouter();
  const [loaded, setLoaded] = useState(true);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number | null>(postsPages);
  const [posts, setPosts] = useState<IPostItem[]>(postsData);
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
        <title>Blog</title>
        <meta name="description" content="Generated by create next app" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <section className={ classnames(st.wrapper, "c-wrap") }>
        <Box
          mt={ { xs: 3, sm: 5 } }
          mb={ 5 }
        >
          <Box
            component="h1"
            className="c-font-20-24 c-sm-font-32-38 c-md-font-48-56 c-fw-500 c-font-color"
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
                mb={ { xs: 3 } }
              >
                <TagsSection
                  title="Tags"
                  type="active"
                  tags={ tags }
                  setActiveTags={ fetchPostsByTags }
                />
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
      </section>
    </>
  );
};

export default Blog;
