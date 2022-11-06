import { Box } from "@mui/material";

import { IPostItem } from "@models";

import { Item } from "./item";

import st from "./posts.module.css";

type Props = {
  data: IPostItem[]
}

export const PostsSection = ({
  data,
}: Props) => {
  console.log(data);

  return (
    <Box
      component="section"
      mx={ { xs: 0, sm: 0 } }
    >
      { data.length > 0 && (
        <ul className={ st.list }>
          { data.map(( item: IPostItem ) => (
            <li key={ item.postId } >
              <Item data={ item } />
            </li>
          )) }
        </ul>
      ) }
    </Box>
  );
};
