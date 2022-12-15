import classNames from "classnames";
import { useContextSelector } from "use-context-selector";

import Link from "next/link";
import Image from "next/image";

import { AppContext } from "@context";
import { bunnerData } from "@models";
import { Icon } from "@components";

import st from "./banner.module.css";

export const Banner = () => {
  const setIsBunnerClosed = useContextSelector(AppContext, state => state.setIsBunnerClosed);

  return (
    <section className={ st.wrapper }>
      <div className={ st.content }>
        { bunnerData.image && (
          <div className={ st.image }>
            <Image
              src={ bunnerData.image }
              alt={ bunnerData.title }
              objectFit="cover"
              width="57"
              height="60"
              placeholder="empty"
              priority={ false}
            />
          </div>
        ) }

        <p className={ classNames("c-font-16-22 c-fw-500") }>{ bunnerData.title }</p>

        <Link href={ bunnerData.linkTo }>
          <a className={ classNames(st.link, "c-font-16-22 c-fw-500") }>
            Learn More
          </a>
        </Link>
      </div>

      <button
        className={ st.close }
        type="button"
        onClick={ () => {
          if(setIsBunnerClosed) {
            setIsBunnerClosed(true);
          }
        } }
      >
        <Icon
          name="menu-close"
          height="17"
          width="17"
        />
      </button>
    </section>
  );
};
