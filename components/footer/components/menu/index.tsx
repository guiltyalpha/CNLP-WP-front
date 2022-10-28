import classnames from "classnames";

import { useRouter } from "next/router";
import Link from "next/link";

import { IMenuLink } from "@models";

import st from "./menu.module.css";

type Props = {
  links: IMenuLink[]
};

export const Menu = ({
  links,
}: Props) => {
  const router = useRouter();

  return (
    <ul className={ st.menu }>
      { links.map(link => (
        <li key={ link.id }>
          { link.disabled && (
            <p className={ classnames(st.link, st.disabled, "c-font-16-22") }>
              { link.title }

              <span className={ classnames( st.soon, "c-font-16-22") }>( soon )</span>
            </p>
          ) }

          { !link.disabled && link.type === "self" && (
            <Link href={ link.path }>
              <a className={ classnames({ [st.active]: router.pathname === link.path }, st.link, "c-font-16-22") }>{ link.title }</a>
            </Link>
          ) }

          { !link.disabled && link.type !== "self" && (
            <a
              className={ classnames({ [st.active]: router.pathname === link.path }, st.link, "c-font-16-22") }
              href={ link.path }
              target="_blank"
              rel="noreferrer"
            >
              <span>{ link.title }</span>
            </a>
          ) }
        </li>
      )) }
    </ul>
  );
};
