import classnames from "classnames";
import { Box } from "@mui/material";

import Link from "next/link";
import Image from "next/image";

import { IAuthorItem } from "@models";
import { Icon } from "@components";

import st from "./authors.module.css";

type Props = {
  authors: IAuthorItem[]
}

export const AuthorsSection = ({
  authors,
}: Props) => {
  return (
    <section>
      <Box
        component="p"
        className="c-font-20-24 c-fw-500 c-font-color"
        mb={ 2 }
      >Authors</Box>

      <section className={ st.wrapper }>
        {/* { authors.length > 0 && authors.map((item: IAuthorItem) => (
          <Link
            href={ `authors/${ item.id }` }
            key={ item.id }
          >
            <a className={ st.author }>
              <Box
                className={ st["author-image"] }
                mr={ 1.5 }
              >
                <Image
                  src={ item.avatar_urls["48"] }
                  alt={ item.name }
                  objectFit="cover"
                  width="48"
                  height="48"
                  placeholder="empty"
                  priority={ false}
                />
              </Box>

              { item.name && <p className={ classnames(st["author-text"], "c-font-16-22 c-fw-500 c-font-color") }>{ item.name }</p> }

              { item.articles.length > 0 && (
                <Box
                  className="c-font-14-20 c-font-color-10"
                  component="p"
                  ml="auto"
                >{ item.articles.length } articles</Box>
              ) }
            </a>
          </Link>
        ) )} */}

        <footer>
          <Link href="/authors">
            <a className={ classnames(st.link, "c-font-16-22 c-font-color-10") }>All authors <Icon style={ { transform: "rotate(90deg)" } } name="arrow-straight" size="18"/></a>
          </Link>
        </footer>
      </section>
    </section>
  );
};
