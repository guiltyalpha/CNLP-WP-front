import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { Icon, Modal } from "@components";
import { AppContext } from "@context";

import st from "./subscription-popup.module.css";

export const SubscriptionPopup = () => {
  const isSubscriptionPopupOpen = useContextSelector(AppContext, state => state.isSubscriptionPopupOpen);
  const setIsSubscriptionPopupOpen = useContextSelector(AppContext, state => state.setIsSubscriptionPopupOpen);

  return (
    <Modal
      isOpen={ isSubscriptionPopupOpen }
      isCloseIcon={ false }
      handleClose={ () => {
        if(setIsSubscriptionPopupOpen) {
          setIsSubscriptionPopupOpen(false);
        }
      } }
    >
      <section className={ classnames(st.wrapper, "c-font-color") }>
        <header className={ st.header }>
          <Box
            className={ st.icon }
            ml="auto"
          >
            <Icon
              name="menu-close"
              size="24"
              onClick={ () => {
                if(setIsSubscriptionPopupOpen) {
                  setIsSubscriptionPopupOpen(false);
                }
              } }
            />
          </Box>
        </header>

        <Box className={ st.content }>
          <Box
            className="c-font-32-38 c-fw-500 c-font-color"
            component="p"
            mb={ 4 }
          >Subscribe to our Blog</Box>

          <p className="c-font-16-22 c-font-color">Join the newsletter to receive the latest AlphaGuilty</p>
          <Box
            className="c-font-16-22 c-font-color"
            component="p"
            mb={ 5 }
          >Blog news & updates in your inbox.</Box>

          <p>Form</p>
        </Box>
      </section>
    </Modal>
  );
};
