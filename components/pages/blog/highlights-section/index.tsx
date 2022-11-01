import classnames from "classnames";
import { Box } from "@mui/material";
import { Splide, SplideTrack, SplideSlide } from "@splidejs/react-splide";

import { IBlogHighlightItem } from "@models";
import { Icon } from "@components";

import { Item } from "./item";

import st from "./highlights.module.css";

type Props = {
  data: IBlogHighlightItem[]
}

export const HighlightsSection = ({
  data,
}: Props) => {
  return (
    <>
      <section className={ st.slider }>
        { data.length > 0 && (
          <Splide
            className={ st["slider-wrapper"] }
            options={ {
              rewind: false,
              fixedWidth: "280px",
              gap: 12,
              pagination: false,
              trimSpace: false,
              mediaQuery: "min",
              perPage: 1,
              perMove: 1,
              flickPower: 300,
            } }
            tag="section"
            hasTrack={ false }
          >
            <div className={ st.list }>
              <SplideTrack>
                { data.map((data: IBlogHighlightItem) => (
                  <SplideSlide key={ data.id }>
                    <Item data={ data } />
                  </SplideSlide>
                ))}
              </SplideTrack>

              <div className={ classnames(st.nav, "splide__arrows") }>
                <button className={ classnames(st.btn, "splide__arrow splide__arrow--prev") }>
                  <Icon
                    size="24"
                    name="arrow-straight"
                    style={ { transform: "rotate(-90deg)" } }
                  />
                </button>

                <button className={ classnames(st.btn, "splide__arrow splide__arrow--next") }>
                  <Icon
                    size="24"
                    name="arrow-straight"
                    style={ { transform: "rotate(90deg)" } }
                  />
                </button>
              </div>
            </div>
          </Splide>
        ) }
      </section>

      <Box
        component="section"
        className={ st.wrap }
        mx={ { xs: 0, sm: 0 } }
      >
        { data.length > 0 && data.map(( item: IBlogHighlightItem) => (
          <Item key={ item.id } data={ item } />
        )) }
      </Box>
    </>
  );
};
