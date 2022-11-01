import { useState, useEffect } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import type { NextPage } from "next";
import Head from "next/head";

import { IBlogHeroSectionData, IBlogHighlightItem, ITagsItem, IAuthorItem, IPostItem } from "@models";
import { HeroSection, HighlightsSection, TagsSection, AuthorsSection, PostsSection, Button } from "@components";

import st from "@styles/pages/blog/blog.module.css";

const Blog: NextPage = () => {
  const [heroItems, setHeroItems] = useState<IBlogHeroSectionData[]>([
    {
      id: 1,
      likes: 5,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/kMrteGNq-y.jpeg",
      createdAt: "2022-08-30 14:13:06.090",
      description: "Desc",
      linkTitle: "linkfsdf",
      image: "https://cnlp-public-dev.s3.amazonaws.com/kMrteGNq-y.jpeg",
      projectId: 1,
      projectName: "Name",
      priorityNumber: 1,
      status: true,
      updatedAt: "2022-08-30 14:13:06.090",
      tags: ["test1", "longtitle here", "lo", "james bond"]
    },
    {
      id: 2,
      likes: 8,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/PHwt90VQvd.png",
      createdAt: "2022-08-30 14:13:06.090",
      description: "Desc",
      linkTitle: "linkdwqd",
      image: "https://cnlp-public-dev.s3.amazonaws.com/PHwt90VQvd.png",
      projectId: 1,
      projectName: "Name",
      priorityNumber: 1,
      status: true,
      updatedAt: "2022-08-30 14:13:06.090",
      tags: ["test1", "longtitle here", "lo", "james bond"]
    },
  ]);

  const [highlightItems, setHighlightItems] = useState<IBlogHighlightItem[]>([
    {
      id: 1,
      likes: 39,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/v5jpCiunNR.png",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "How to Show FPS in CS:GO | CS:GO FPS Commands",
      description: "Feugiat ullamcorper magnis tpa. Pellentesque sit odio amet, ulcorper aenean ullamcorper Ultricies tempus arcu lorem gravida morbi. Elementum, tincidunt est amet, ullamcorper cras ut purus augue. Tristique neque consequat in purus facilisis maecenas cras faucibus purus. At sapien pretium in et ut vestibulum in vel.",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/v5jpCiunNR.png",
      tags: ["test1", "longtitle here", "lo", "james bond"]
    },
    {
      id: 2,
      likes: 96,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/VK17vj0tau.png",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "Dictum vivamus sagittis",
      description: "Feugiat ullamcorper magnis tpa. Pellentesque sit odio amet, ulcorper aenean ullamcorper Ultricies tempus arcu lorem gravida morbi. Elementum, tincidunt est amet, ullamcorper cras ut purus augue. Tristique neque consequat in purus facilisis maecenas cras faucibus purus. At sapien pretium in et ut vestibulum in vel.",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/VK17vj0tau.png",
      tags: ["Quests", "Quize"]
    },
    {
      id: 3,
      likes: 96,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/wQEYGPk_Km.png",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "Commodo massa et sit nulla ultricies facilisi. Commodo laoi jdbfv",
      description: "Feugiat ullamcorper magnis tpa. Pellentesque sit odio amet, ulcorper aenean ullamcorper Ultricies tempus arcu lorem gravida morbi. Elementum, tincidunt est amet, ullamcorper cras ut purus augue. Tristique neque consequat in purus facilisis maecenas cras faucibus purus. At sapien pretium in et ut vestibulum in vel.",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/wQEYGPk_Km.png",
      tags: ["Quests", "Refer friends", "Quize", "longtitle here"]
    },
  ]);

  const [tags, setTags] = useState<ITagsItem[]>([
    {
      id: 1,
      selectStatus: false,
      title: "NFT"
    },
    {
      id: 2,
      selectStatus: false,
      title: "Tokens"
    },
    {
      id: 3,
      selectStatus: false,
      title: "Blockchain"
    },
    {
      id: 4,
      selectStatus: false,
      title: "Bitcoin"
    },
    {
      id: 5,
      selectStatus: false,
      title: "News"
    },
    {
      id: 6,
      selectStatus: false,
      title: "Forecast"
    },
    {
      id: 7,
      selectStatus: false,
      title: "AlphaLoyalty"
    },
    {
      id: 8,
      selectStatus: false,
      title: "Learn"
    },
  ]);

  const [activeTags, setActiveTags] = useState<ITagsItem[]>([]);
  const [authors, setAuthors] = useState<IAuthorItem[]>([
    {
      id: 1,
      author: "Ludmila Prijmachenko",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/PM95zZWand.png",
      articles: [
        {
          id: 1,
          createdAt: "Apr 12, 2022",
          title: "Based on blockchain tokens and NFTs.",
          likes: 8,
          read: 4,
        },
      ],
      link: "/",
      socials: {
        size: "20",
        type: "secondary",
      },
      about: "some text"
    },
    {
      id: 2,
      author: "Christina Solomonova",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/PM95zZWand.png",
      articles: [
        {
          id: 1,
          createdAt: "Apr 12, 2022",
          title: "Based on blockchain tokens and NFTs.",
          likes: 8,
          read: 4,
        },
      ],
      link: "/",
      socials: {
        size: "20",
        type: "secondary",
      },
      about: "some text"
    },
  ]);

  const [postItems, setPostItems] = useState<IPostItem[]>([
    {
      id: 1,
      likes: 39,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/D0ZqM8YMvJ.png",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "How to Show FPS in CS:GO | CS:GO FPS Commands",
      description: "Feugiat ullamcorper magnis tpa. Pellentesque sit odio amet, ulcorper aenean ullamcorper Ultricies tempus arcu lorem gravida morbi. Elementum, tincidunt est amet, ullamcorper cras ut purus augue. Tristique neque consequat in purus facilisis maecenas cras faucibus purus. At sapien pretium in et ut vestibulum in vel.",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/D0ZqM8YMvJ.png",
      tags: ["test1", "longtitle here", "lo", "james bond"]
    },
    {
      id: 2,
      likes: 39,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/IZHWkwMDTh.jpeg",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "Scelerisque fa proin venenatis.",
      description: "Learn about FIO NFT signatures",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/IZHWkwMDTh.jpeg",
      tags: ["test1", "longtitle here", "lo", "james bond"]
    },
    {
      id: 3,
      likes: 12,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/PM95zZWand.png",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "Scelerisque fa proin venenatis.",
      description: "Learn about FIO NFT signatures",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/7wjdItnUfK.png",
      tags: ["test1", "longtitle here",]
    },
  ]);

  useEffect(() => {
    const activeTags = tags.filter((tag: ITagsItem) => (tag.selectStatus));

    setActiveTags(activeTags);
  }, [tags]);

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

          { heroItems.length > 0 && heroItems && (
            <Box mb={ 5 }>
              <HeroSection data={ heroItems }/>
            </Box>
          ) }

          { highlightItems.length > 0 && highlightItems && (
            <Box mb={ 5 } mr={ { xs: -2, sm: -3, md: 0 } }>
              <HighlightsSection data={ highlightItems }/>
            </Box>
          ) }

          <section className={ st["posts-wrapp"] }>
            <Box
              className={ st.posts }
              component="section"
              mb={ { xs: 5, md: 0 } }
            >
              <PostsSection data={ postItems }/>

              <Box
                component="footer"
                className={ st.footer }
                mt={ 3 }
              >
                <Button
                  style="secondary"
                >
                  Show next 10
                </Button>
              </Box>
            </Box>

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
                  setActiveTags={ setTags }
                />
              </Box>
            ) }

            { authors.length > 0 && (
              <Box
                className={ st.authors }
                component="section"
              >
                <AuthorsSection authors={ authors }/>
              </Box>
            ) }
          </section>
        </Box>
      </section>
    </>
  );
};

export default Blog;
