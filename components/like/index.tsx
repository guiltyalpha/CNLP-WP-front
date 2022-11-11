import { useEffect, useState } from "react";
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
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [localLikes, setLocalLikes] = useState<string>(likes);

  const postBlogArticleLike = useContextSelector(ApiContext, state => state.postBlogArticleLike);

  const handleClick = () => {
    const likedIds = localStorage.getItem("likedIds");

    if(!likedIds) {
      handleLike("like", likedIds);

      return;
    }

    const isLiked = likedIds.includes(`,${id},`);

    if(isLiked) {
      handleLike("dislike", likedIds);

      return;
    }

    handleLike("like", likedIds);
  };

  const handleLike = async (type: "like" | "dislike", likedIds: string | null) => {
    if(!postBlogArticleLike) {
      return;
    }

    setIsLoaded(false);

    try {
      await postBlogArticleLike(id, type);

      if(!likedIds) {
        localStorage.setItem("likedIds", `,${id},`);

        const event = new StorageEvent("storage", {
          key: "updateLike",
          newValue: `${id},${+localLikes + 1},${true}`,
        });

        window.dispatchEvent( event );

        return;
      }

      const newVal = type === "like" ? +localLikes + 1 : +localLikes - 1;

      if(type === "like") {
        const updatesString = `${likedIds},${id},`;
        localStorage.setItem("likedIds", updatesString);
      } else {
        const updatesString = likedIds.replace(`,${id},`, "");
        localStorage.setItem("likedIds", updatesString);
      }

      const event = new StorageEvent("storage", {
        key: "updateLike",
        newValue: `${id},${newVal},${type === "like"}`,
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

    if(+info[0] === id) {
      setLocalLikes(info[1]);
      setIsLiked(info[2] === "true");
    }
  };

  useEffect(() => {
    const likedIds = localStorage.getItem("likedIds");

    if(!likedIds) {
      setIsLiked(false);
      setIsLoaded(true);

      return;
    }

    const isLiked = likedIds.includes(`,${id},`);

    if(isLiked) {
      setIsLiked(true);
      setIsLoaded(true);

      return;
    }

    setIsLiked(false);
    setIsLoaded(true);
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
      { !isLoaded && (
        <CircularProgress color="inherit" size={ 16 } />
      ) }

      { isLoaded && (
        <Icon
          className={ classnames({ [st.active]: isLiked }, st.icon) }
          name="like"
          height="24"
          width="24"
          onClick={ handleClick }
        />
      ) }

      <Box
        component="p"
        ml={ .5 }
        className="c-font-14-20"
      >
        { localLikes }
      </Box>
    </div>
  );
};
