import { Box } from "@mui/material";

import { IBlogHighlightItem } from "@models";

import { Item } from "./item";

import st from "./highlights.module.css";

type Props = {
  data: IBlogHighlightItem[]
}

export const HighlightsSection = ({
  data,
}: Props) => {
  const items: IBlogHighlightItem[] = [
    {
      id: 1,
      likes: 39,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "How to Show FPS in CS:GO | CS:GO FPS Commands",
      description: "Feugiat ullamcorper magnis tpa. Pellentesque sit odio amet, ulcorper aenean ullamcorper Ultricies tempus arcu lorem gravida morbi. Elementum, tincidunt est amet, ullamcorper cras ut purus augue. Tristique neque consequat in purus facilisis maecenas cras faucibus purus. At sapien pretium in et ut vestibulum in vel.",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      tags: ["test1", "longtitle here", "lo", "james bond"]
    },
    {
      id: 2,
      likes: 96,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "Dictum vivamus sagittis",
      description: "Feugiat ullamcorper magnis tpa. Pellentesque sit odio amet, ulcorper aenean ullamcorper Ultricies tempus arcu lorem gravida morbi. Elementum, tincidunt est amet, ullamcorper cras ut purus augue. Tristique neque consequat in purus facilisis maecenas cras faucibus purus. At sapien pretium in et ut vestibulum in vel.",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      tags: ["Quests", "Quize"]
    },
    {
      id: 3,
      likes: 96,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      createdAt: "2022-08-30 14:13:06.090",
      timeToRead: "7 min.",
      title: "Commodo massa et sit nulla ultricies facilisi. Commodo laoi jdbfv",
      description: "Feugiat ullamcorper magnis tpa. Pellentesque sit odio amet, ulcorper aenean ullamcorper Ultricies tempus arcu lorem gravida morbi. Elementum, tincidunt est amet, ullamcorper cras ut purus augue. Tristique neque consequat in purus facilisis maecenas cras faucibus purus. At sapien pretium in et ut vestibulum in vel.",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      tags: ["Quests", "Refer friends", "Quize", "longtitle here"]
    },
  ];

  return (
    <Box
      component="section"
      className={ st.wrap }
      mx={ { xs: 0, sm: 0 } }
    >
      { items.length > 0 && items.map(( item: IBlogHighlightItem) => (
        <Item key={item.id } data={ item } />
      )) }
    </Box>
  );
};
