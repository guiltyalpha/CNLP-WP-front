import { Box } from "@mui/material";
import { useRef } from "react";
import classnames from "classnames";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";

import { IBlogHeroSectionData } from "@models";
import { Icon } from "@components";

import { Item } from "./item";

import st from "./hero.module.css";

type Props = {
  data: IBlogHeroSectionData[]
}

export const HeroSection = ({
  data,
}: Props) => {
  const slider = useRef(null);

  const items = [
    {
      id: 1,
      likes: 5,
      author: "Rebecca Goldencheeks",
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      createdAt: "2022-08-30 14:13:06.090",
      description: "Desc",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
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
      authorImage: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      createdAt: "2022-08-30 14:13:06.090",
      description: "Desc",
      linkTitle: "link",
      image: "https://cnlp-public-dev.s3.amazonaws.com/k4_HLxB15O.jpeg",
      projectId: 1,
      projectName: "Name",
      priorityNumber: 1,
      status: true,
      updatedAt: "2022-08-30 14:13:06.090",
      tags: ["test1", "longtitle here", "lo", "james bond"]
    },
  ];

  return (
    <Box
      component="section"
      className={ st.wrap }
      mx={ { xs: -2, sm: 0 } }
    >
      { data.length === 1 && (
        <Item data={ data[0] } />
      ) }

      { items.length === 1 && (
        <Item data={ data[0] } />
      ) }

      { items.length > 1 && (
        <Splide
          ref={ slider }
          options={ {
            perPage: 1,
            perMove: 1,
            rewind: true,
            rewindByDrag: true,
            pagination: true,
            autoplay: true,
            interval: 5000,
            trimSpace: false,
            dragMinThreshold: {
              mouse: 2,
              touch: 4,
            },
            flickPower: 300,
          } }
          tag="section"
          hasTrack={ false }
        >
          <div className={ st.list }>
            <SplideTrack>
              { items.map((data) => (
                <SplideSlide key={ data.id }>
                  <Item data={ data } />
                </SplideSlide>
              ))}
            </SplideTrack>

            <div className={ classnames(st.nav, "splide__arrows") }>
              <button
                className={ classnames(st.btn, "splide__arrow splide__arrow--prev") }
                style={ { transform: "rotate(90deg)" } }
              >
                <Icon
                  size="16"
                  name="menu-select"
                />
              </button>

              <button
                className={ classnames(st.btn, "splide__arrow splide__arrow--next") }
                style={ { transform: "rotate(-90deg)" } }
              >
                <Icon
                  size="24"
                  name="menu-select"
                />
              </button>
            </div>
          </div>
        </Splide>
      ) }
    </Box>
  );
};
