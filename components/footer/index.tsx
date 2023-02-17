import { useMemo } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

import Link from "next/link";

import { PRODUCTS_LINKS, KNOWLEDGE_BASE_LINKS, ELinks } from "@models";
import { Icon, SocialMedia, Subscription } from "@components";

import { Menu } from "./components/menu";

import st from "./footer.module.css";

export const Footer = () => {
  const currentYear = useMemo(() => {
    return DateTime.now().year;
  }, []);

  return (
    <footer className={st["footer-wrapper"]}>
      <div className={classnames(st.footer, "c-wrap")}>
        <section className={classnames(st.section, st.bl1)}>
          <Link href="/">
            <a className={st.logo}>
              <Icon name="logo" height="24" width="140" />
            </a>
          </Link>

          <p className={classnames(st["copyright-text"], "c-font-12-16")}>
            © {currentYear} AlphaGuilty.
          </p>

          <div className={classnames(st.nav, "c-font-12-16")}>
            <Link
              href={`${process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN}/terms-and-condition`}
            >
              <a className={st.link}>Terms of Service</a>
            </Link>

            <p className={st.divider}>|</p>

            <Link
              href={`${process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN}/privacy-policy`}
            >
              <a className={classnames(st.link, "c-font-12-16")}>
                Privacy Policy
              </a>
            </Link>
          </div>

          <Link
            href={`${process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN}/cookies-policy`}
          >
            <a className={classnames(st.link, "c-font-12-16")}>
              Cookies Policy
            </a>
          </Link>
        </section>

        <section className={classnames(st.section, st.bl2)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>Product</h3>

          <Menu links={PRODUCTS_LINKS} />
        </section>

        <section className={classnames(st.section, st.bl3)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>AlphaAcademy</h3>

          <Menu links={KNOWLEDGE_BASE_LINKS} />
        </section>

        <section className={classnames(st.section, st.email)}>
          <h3 className={classnames(st.title, "c-font-16-22")}>
            Subscribe to our newsletter
          </h3>

          <Subscription />

          <Box mt={1.5}>
            <SocialMedia
              size="20"
              align="left"
              twitter={ELinks.twitter}
              telegram={ELinks.telegram}
              discord={ELinks.discord}
              medium={ELinks.medium}
              tiktok={ELinks.tiktok}
              youtube={ELinks.youtube}
            />
          </Box>
        </section>
      </div>
    </footer>
  );
};
