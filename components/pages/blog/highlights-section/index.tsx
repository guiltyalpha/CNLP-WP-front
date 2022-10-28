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
  return (
    <Box
      component="section"
      className={ st.wrap }
      mx={ { xs: 0, sm: 0 } }
    >
      { data.length > 0 && data.map(( item: IBlogHighlightItem) => (
        <Item key={item.id } data={ item } />
      )) }
    </Box>
  );
};
