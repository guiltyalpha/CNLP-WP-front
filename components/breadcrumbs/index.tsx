import { useMemo } from "react";
import classnames from "classnames";
import Link from "next/link";

import { Icon } from "@components";

import st from "./breadcrumbs.module.css";

interface ILink {
  id: number
  title: string | null
  link: string | null
}

type Props = {
  links: ILink[]
}

export const BreadCrumbs = ({
  links,
}: Props) => {
  const activeItems = useMemo(() => {
    return links.splice(0, links.length - 1);
  }, [links]);

  return (
    <div className={ st.list }>
      { activeItems.map((link: ILink) => (
        <Link
          href={ link.link || "" }
          key={ link.id }
        >
          <a className={ classnames(st.link, st.active, "c-font-14-20") }>
            <span>{ link.title }</span>

            <Icon
              name="slider-arrow"
              size="13"
            />
          </a>
        </Link>
      )) }

      <p className={ classnames(st.link, "c-font-14-20") }>
        <span>{ links[links.length - 1].title }</span>
      </p>
    </div>
  );
};
