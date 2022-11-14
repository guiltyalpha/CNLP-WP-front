import { Box } from "@mui/material";
import { useRef } from "react";
import classnames from "classnames";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";

import { IPostItem } from "@models";
import { Icon } from "@components";

import { Item } from "./item";

import st from "./hero.module.css";

type Props = {
  data: IPostItem[]
}

export const HeroSection = ({
  data,
}: Props) => {
  const slider = useRef(null);

  console.log(data);

  return (
    <Box
      component="section"
      className={ st.wrap }
      mx={ { xs: -2, sm: 0 } }
    >
      { data.length === 1 && (
        <Item data={ data[0] } />
      ) }

      { data.length > 1 && (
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
              { data.map((item) => (
                <SplideSlide key={ item.postId }>
                  <Item data={ item } />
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
