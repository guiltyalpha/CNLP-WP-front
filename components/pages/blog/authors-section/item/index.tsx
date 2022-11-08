import classnames from "classnames";
import { Box } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

import { IAuthorItem } from "@models";
import { Icon } from "@components";

import st from "./item.module.css";

type Props = {
  data: IAuthorItem
}

export const Item = ({
  data,
}: Props) => {
  return (
    <Link href={ `authors/${ data.slug }` }>
      <a className={ st.author }>
        <Box
          className={ st["author-image"] }
          mr={ 1.5 }
        >
          { data.authorsImage.authorImg?.uri ? (
            <Image
              src={ data.authorsImage.authorImg?.uri }
              alt={ data.name }
              objectFit="cover"
              width="48"
              height="48"
              placeholder="empty"
              priority={ false}
            />
          ) : (
            <Icon
              name="image-error"
              size="20"
            />
          ) }
        </Box>

        { data.name && <p className={ classnames(st["author-text"], "c-font-16-22 c-fw-500 c-font-color") }>{ data.name }</p> }

        { data.posts.nodes && data.posts.nodes.length > 0 && (
          <Box
            className="c-font-14-20 c-font-color-10"
            component="p"
            ml="auto"
          >{ data.posts.nodes.length } articles</Box>
        ) }
      </a>
    </Link>
  );
};
