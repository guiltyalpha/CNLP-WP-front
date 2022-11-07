import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import {
  FacebookShareButton,
  LinkedinShareButton,
  RedditShareButton,
  TwitterShareButton,
} from "react-share";

import { Icon, Modal } from "@components";

import st from "./share.module.css";

type Props = {
  url: string
}

export const Share = ({
  url,
}: Props) => {
  const [popupOpen, setPopupOpen] = useState<boolean>(false);

  const copyPath = () => {
    navigator.clipboard.writeText(url);
  };

  return (
    <div
      className="c-font-color"
      onClick={ (e) => {
        e.preventDefault();
        e.stopPropagation();
      } }
    >
      <div
        className={ st.wrapper }
        onClick={ () => setPopupOpen(true) }
      >
        <Icon
          name="share"
          height="24"
          width="24"
        />

        <Box
          component="p"
          ml={ .5 }
          className="c-font-16-22"
        >
          Share
        </Box>
      </div>

      <Modal
        isOpen={ popupOpen }
        isCloseIcon={ false }
        handleClose={ () => {
          setPopupOpen(false);
        } }
      >
        <section className={ classnames(st.modal, "c-font-color") }>
          <header className={ st.header }>
            <p>Share</p>

            <Box
              className={ st.icon }
              ml="auto"
            >
              <Icon
                name="menu-close"
                size="24"
                onClick={ () => setPopupOpen(false) }
              />
            </Box>
          </header>

          <Box
            className={ st.content }
            onClick={ () => setPopupOpen(false) }
          >
            <button
              className={ st.icon }
              onClick={ copyPath }
            >
              <Icon
                name="link"
                size="24"
              />

              <span>Copy link</span>
            </button>

            <TwitterShareButton className={ st.icon } url={ url }>
              <Icon
                name="twitter"
                size="24"
              />

              <span>Share on Facebook</span>
            </TwitterShareButton>

            <FacebookShareButton className={ st.icon } url={ url }>
              <Icon
                name="facebook"
                size="24"
              />

              <span>Share on Facebook</span>
            </FacebookShareButton>

            <LinkedinShareButton className={ st.icon } url={ url }>
              <Icon
                name="linkedin"
                size="24"
              />

              <span>Share on Linkedin</span>
            </LinkedinShareButton>

            <RedditShareButton className={ st.icon } url={ url }>
              <Icon
                name="reddit"
                size="24"
              />

              <span>Share on Reddit</span>
            </RedditShareButton>
          </Box>
        </section>
      </Modal>
    </div>
  );
};
