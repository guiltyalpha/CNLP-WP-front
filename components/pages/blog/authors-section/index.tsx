import classnames from "classnames";
import { Box } from "@mui/material";

import Link from "next/link";


import { IAuthorItem } from "@models";
import { Icon } from "@components";

import { Item } from "./item";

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
        { authors.length > 0 && authors.map((author: IAuthorItem) => (
          <Item data={ author } key={ author.userId }/>
        ) )}

        <footer>
          <Link href="/authors">
            <a className={ classnames(st.link, "c-font-16-22 c-font-color-10") }>All authors <Icon style={ { transform: "rotate(90deg)" } } name="arrow-straight" size="18"/></a>
          </Link>
        </footer>
      </section>
    </section>
  );
};
