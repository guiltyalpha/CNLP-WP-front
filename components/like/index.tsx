import { useEffect, useState, useRef } from "react";
import { Box, CircularProgress } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";

import { Icon } from "@components";
import { ApiContext } from "@context";

import st from "./like.module.css";

type Props = {
  id: number
  likes: string
}

export const Like = ({
  id,
  likes
}: Props) => {
  const localLikes = useRef(likes);
  const localId = useRef(id);

  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const postBlogArticleLike = useContextSelector(ApiContext, state => state.postBlogArticleLike);

  const handleClick = async () => {
    if(!postBlogArticleLike) {
      return;
    }

    let likedIds;

    if(!localStorage.getItem("likedIds")) {
      await localStorage.setItem("likedIds", "");
    }


    likedIds = localStorage.getItem("likedIds") || "";

    const isLiked = likedIds.includes(`${localId.current},`);
    const actionType = isLiked ? "dislike" : "like";

    setIsLoaded(false);

    try {
      await postBlogArticleLike(id, actionType);

      const newVal = actionType === "like" ? +localLikes.current + 1 : +localLikes.current - 1;

      if(actionType === "like") {
        const updatesString = `${likedIds}${localId.current},`;
        await localStorage.setItem("likedIds", updatesString);
      } else {
        const updatesString = likedIds.replace(`${localId.current},`, "");
        await localStorage.setItem("likedIds", updatesString);
      }

      const event = new StorageEvent("storage", {
        key: "updateLike",
        newValue: `${localId.current},${newVal},${actionType === "like"}`,
      });

      window.dispatchEvent( event );
    } catch (error) {
    } finally {
      setIsLoaded(true);
    }
  };

  const handleStorageChange = (e: any) => {
    if(e.key !== "updateLike") {
      return;
    }

    const { newValue } = e;

    if(!newValue) {
      return;
    }

    const info = newValue.split(",");

    if(+info[0] === localId.current) {
      localLikes.current = info[1];
      setIsLiked(info[2] === "true");
    }
  };

  useEffect(() => {
    const likedIds = localStorage.getItem("likedIds");

    if(!likedIds) {
      return;
    }

    const isLiked = likedIds.includes(`${localId.current},`);

    setIsLiked(isLiked);
  }, []);

  useEffect(() => {
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <div
      className={ classnames(st.wrapper, "c-font-color") }
      onClick={ (e) => {
        e.preventDefault();
        e.stopPropagation();
      } }
    >
      <div className={ st["icon-wrapper"] }>
        { !isLoaded && (
          <CircularProgress color="inherit" size={ 16 } />
        ) }

        { isLoaded && (
          <Icon
            className={ classnames({ [st.active]: isLiked }, st.icon) }
            name="like"
            height="16"
            width="16"
            onClick={ handleClick }
          />
        ) }
      </div>

      <Box
        component="p"
        ml={ .5 }
        className="c-font-14-20"
      >
        { localLikes.current }
      </Box>
    </div>
  );
};
