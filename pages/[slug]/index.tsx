import { useState, useEffect } from "react";
import classnames from "classnames";
import { Box, CircularProgress } from "@mui/material";
import type { NextPage } from "next";
import Head from "next/head";
import Link from "next/link";
import { DateTime } from "luxon";
import Router from "next/router";

import { client } from "@utils";
import { IPostItem } from "@models";
import { GET_POST_BY_SLUG, GET_POSTS } from "@queries";

import {
  TagsSection,
  AuthorSection,
  PostsSection,
  BreadCrumbs,
  Like,
  Button,
  Icon,
  Share,
} from "@components";

import st from "@styles/pages/blog/article.module.css";

export const getServerSideProps = async ({ params, res }: any) => {
  try {
    const { data } = await client.query({
      query: GET_POST_BY_SLUG,
      variables: {
        slug: params.slug,
      },
    });

    const { data: postsResponse } = await client.query({
      query: GET_POSTS,
    });

    const posts = postsResponse.posts.nodes;

    let suggestedPosts: IPostItem[] | null = null;

    if (posts && posts.length > 1) {
      const postId = data.postBy.postId;

      suggestedPosts = posts.filter(
        (post: IPostItem) => post.postId !== postId
      );

      if (suggestedPosts && suggestedPosts.length > 3) {
        const itemsLength = suggestedPosts.length;
        const rundomPosts: IPostItem[] = [];

        const arr = [];
        while (arr.length < 3) {
          var r = Math.floor(Math.random() * itemsLength) + 1;

          if (arr.indexOf(r) === -1) {
            arr.push(r);
          }
        }

        arr.forEach((index: number) => {
          rundomPosts.push((suggestedPosts as IPostItem[])[index - 1]);
        });

        suggestedPosts = rundomPosts;
      }
    }

    return {
      props: {
        post: data.postBy,
        suggestedPosts,
      },
    };
  } catch (error) {
    return {
      notFound: true,
    };
  }
};

type Props = {
  post: IPostItem;
  suggestedPosts: null | IPostItem[];
};

const Article: NextPage<Props> = ({ post, suggestedPosts }: Props) => {
  const [loaded, setLoaded] = useState<boolean>(true);

  const links = [
    {
      id: 1,
      title: "Blog",
      link: "/",
    },
    {
      id: 2,
      title: "Authors",
      link: "/authors",
    },
    {
      id: 3,
      title:
        post.customAuthors?.nodes && post.customAuthors?.nodes[0]
          ? post.customAuthors?.nodes[0].name
          : "No author",
      link: `/authors/${
        post.customAuthors?.nodes && post.customAuthors?.nodes[0]
          ? post.customAuthors?.nodes[0].slug
          : ""
      }`,
    },
    {
      id: 4,
      title: post.title,
      link: `/${post.slug}`,
    },
  ];

  useEffect(() => {
    Router.events.on("routeChangeStart", () => setLoaded(false));
    Router.events.on("routeChangeComplete", () => setLoaded(true));

    return () => {
      Router.events.off("routeChangeStart", () => setLoaded(false));
      Router.events.off("routeChangeError", () => setLoaded(true));
    };
  }, []);

  return (
    <>
      <Head>
        <title>{post.seo.title}</title>
        <meta name="description" content={post.seo.metaDesc} />
        <meta name="keywords" content={post.seo.metaKeywords} />

        <meta
          name="author"
          content={
            post.customAuthors?.nodes && post.customAuthors?.nodes[0]
              ? post.customAuthors?.nodes[0].name
              : ""
          }
        />

        <meta property="og:title" content={post.seo.title} />
        <meta property="og:type" content={post.seo.opengraphType} />
        <meta
          property="og:image"
          content={post.featuredImage?.node?.sourceUrl || ""}
        />
        <meta property="og:url" content={post.seo.opengraphUrl} />
        <meta property="og:description" content={post.seo.metaDesc} />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={post.seo.title} />
        <meta name="twitter:description" content={post.seo.metaDesc} />
        <meta
          name="twitter:image"
          content={post.featuredImage?.node?.sourceUrl || ""}
        />

        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={st.wrapper}>
        <Box className={classnames(st.container)} mt={5} mb={5}>
          <Box className={st.header} mb={{ xs: 3 }}>
            <Box className={classnames(st["header-breadcrumbs"])} mb={3}>
              <BreadCrumbs links={links} />
            </Box>

            {post.likes && post.postId && (
              <Box
                className={classnames(st["header-like"])}
                mr={{ xs: 1, sm: 0 }}
              >
                {loaded ? (
                  <Like id={post.postId} likes={post.likes} />
                ) : (
                  <Box mr={2}>
                    <CircularProgress color="inherit" size={20} />
                  </Box>
                )}
              </Box>
            )}

            {post.likes && (
              <Box
                className={classnames(
                  st.decor,
                  st["decor-first"],
                  "c-font-24-24 c-font-color-11"
                )}
                component="span"
                mx={1}
              ></Box>
            )}

            <Box
              className={classnames(st["header-share"])}
              ml={{ xs: 1, sm: 0 }}
            >
              <Share
                url={`${process.env.NEXT_PUBLIC_BLOG_DOMEN}/${post.slug}`}
              />
            </Box>

            <Box className={st["header-inf"]}>
              {post.dateGmt && (
                <p className="c-sm-font-16-22 c-font-color">
                  {DateTime.fromISO(`${post.dateGmt}`)
                    .toUTC()
                    .toFormat("MMM dd, y")}
                </p>
              )}

              {post.dateGmt && post.readTime.readingTime && (
                <Box
                  className={classnames(
                    st.decor,
                    "c-font-24-24 c-font-color-11"
                  )}
                  component="span"
                  mx={1}
                ></Box>
              )}

              {post.readTime.readingTime && (
                <p className="c-sm-font-16-22 c-font-color">
                  Read {post.readTime.readingTime} min.
                </p>
              )}
            </Box>
          </Box>

          <Box
            className={classnames(st.content, "c-font-color")}
            mb={{ xs: 3 }}
          >
            <Box
              component="h1"
              className="c-font-32-38 c-md-font-48-56 c-fw-500 c-font-color"
              mb={2}
            >
              {post.title}
            </Box>

            <Box
              className={classnames("c-font-color wp-container")}
              dangerouslySetInnerHTML={{ __html: post.content || "" }}
            />
          </Box>

          <Box
            className={st["footer-nav"]}
            mb={{ xs: 3, sm: suggestedPosts ? 5 : 0 }}
          >
            {post.likes && post.postId && (
              <Box
                className={classnames(st["footer-like"])}
                mr={{ xs: 1, sm: 0 }}
              >
                {loaded ? (
                  <Like id={post.postId} likes={post.likes} />
                ) : (
                  <Box mr={2}>
                    <CircularProgress color="inherit" size={20} />
                  </Box>
                )}
              </Box>
            )}

            {post.likes && (
              <Box
                className={classnames(
                  st.decor,
                  st["decor-first"],
                  "c-font-24-24 c-font-color-11"
                )}
                component="span"
                mx={1}
              ></Box>
            )}

            <Box
              className={classnames(st["footer-share"])}
              ml={{ xs: "auto", sm: 0 }}
            >
              <Share
                url={`${process.env.NEXT_PUBLIC_BLOG_DOMEN}/${post.slug}`}
              />
            </Box>
          </Box>

          {/* <Box
            className={ st["footer-btns"] }
            mb={ { xs: 3, sm: suggestedPosts ? 5 : 0 } }
          >
            { post.previous && (
              <Link href={ `${ post.previous.slug }` }>
                <a className={ st["button-link"] }>
                  <Button
                    className={ st.button }
                    style="secondary"
                    size="small"
                  >
                    <span>
                      <Icon style={ { transform: "rotate(-90deg)" } } name="arrow-straight" size="16"/>

                      Previous article
                    </span>
                  </Button>
                </a>
              </Link>
            ) }

            { post.next && (
              <Link href={ `${ post.next.slug }` }>
                <a className={ st["button-link"] }>
                  <Button
                    className={ st.button }
                    style="secondary"
                    size="small"
                  >
                    <span>
                      Next article

                      <Icon style={ { transform: "rotate(90deg)" } } name="arrow-straight" size="16"/>
                    </span>
                  </Button>
                </a>
              </Link>
            ) }
          </Box> */}

          {suggestedPosts && suggestedPosts.length > 0 && (
            <Box className={st.posts}>
              <Box
                className={classnames(
                  st.suggest,
                  "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
                )}
                component="h3"
                mb={3}
              >
                Suggested articles
              </Box>

              <PostsSection data={suggestedPosts} />
            </Box>
          )}

          <Box className={st.right}>
            {post.customAuthors.nodes && post.customAuthors.nodes[0] && (
              <Box className={st.author} mb={{ xs: 5, sm: 5 }}>
                <AuthorSection
                  currentPostSlug={post.slug}
                  author={post.customAuthors.nodes[0]}
                  type="links"
                />
              </Box>
            )}

            {post.tags.nodes && post.tags.nodes.length > 0 && (
              <Box
                className={classnames(st.tags)}
                mb={{ xs: suggestedPosts ? 5 : 0, md: 0 }}
              >
                <Box className={st["tags-desctop"]}>
                  <TagsSection
                    title="Article tags"
                    type="show"
                    tags={post.tags.nodes.map((tag, it) => ({
                      id: it,
                      title: tag.name,
                      slug: tag.slug,
                      selectStatus: false,
                    }))}
                  />
                </Box>

                <Box className={st["tags-mobile"]}>
                  <TagsSection
                    title="Article tags"
                    type="show-slide"
                    tags={post.tags.nodes.map((tag, it) => ({
                      id: it,
                      title: tag.name,
                      slug: tag.slug,
                      selectStatus: false,
                    }))}
                  />
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      </div>
    </>
  );
};

export default Article;
