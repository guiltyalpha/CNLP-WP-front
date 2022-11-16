import { isMobile } from "react-device-detect";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";

import Link from "next/link";
import { useRouter } from "next/router";

import { Button, Icon } from "@components";
import { AppContext } from "@context";
// import { Wallet } from "./components/wallet";

import st from "./header.module.css";

export const Header = () => {
  const router = useRouter();

  const isMenuOpen = useContextSelector(AppContext, state => state.isMenuOpen);
  const setIsMenuOpen = useContextSelector(AppContext, state => state.setIsMenuOpen);

  return (
    <header className={ st.header }>
      <Link href={ process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN || "" }>
        <a className={ st.logo }>
          <Icon
            name="logo"
            height="32"
            width="187"
            onClick={ () => {
              if(router.pathname === "/") {
                window.location.reload();
              }
            } }
          />
        </a>
      </Link>

      { !router.pathname.includes("whitelisting") && (
        <Box className={ st.menu } sx={ { ml: "auto" } }>
          <Icon
            name={ isMenuOpen ? "menu-close" : "menu-open" }
            height="24"
            width="24"
            onClick={ () => {
              if(setIsMenuOpen) {
                setIsMenuOpen(!isMenuOpen);
              }
            } }
          />
        </Box>
      ) }


      { !isMobile && (
        <>
          <Box className={ st.wallet } sx={ { ml: "auto" } }>
            <Button
              style="checked"
              size="small"
              target="_self"
              href={ `${ process.env.NEXT_PUBLIC_MAIN_SITE_DOMEN }/loyalty` }
            >
              <Box sx={ { display: "flex", alignItems: "center" } }>
                <Icon
                  name="menu-loyalty"
                  width="18"
                  height="18"
                />

                <Box
                  component="span"
                  sx={ { ml: 1 } }
                >
                  AlphaLoyalty
                </Box>
              </Box>
            </Button>
          </Box>

          {/* <Box className={ st.wallet } sx={ { ml: 1.5 } }>
            <Wallet />
          </Box> */}
        </>
      ) }
    </header>
  );
};
