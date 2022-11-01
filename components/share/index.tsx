import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";

import { Icon } from "@components";

import st from "./share.module.css";

export const Share = () => {
  return (
    <div
      className={ classnames(st.wrapper, "c-font-color") }
      onClick={ (e) => {
        e.preventDefault();
        e.stopPropagation();
      } }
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
  );
};
