import { useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";

import { ITagsItem } from "@models";

import st from "./tags.module.css";

type Props = {
  tags: ITagsItem[]
  type: "show" | "active"
  title: string
  setActiveTags?: React.Dispatch<React.SetStateAction<ITagsItem[]>>
}

export const TagsSection = ({
  tags,
  type,
  title,
  setActiveTags,
}: Props) => {
  const [showAll, setShowAll] = useState<boolean>(true);

  const handleStatus = (item: ITagsItem | null) => {
    if(item === null) {
      setShowAll(true);
      updateSelectStatus(null);

      return;
    }

    updateSelectStatus(item);
  };

  const updateSelectStatus = (item: ITagsItem | null) => {
    if(item === null && setActiveTags) {
      const updatedStatus = tags.map((item: ITagsItem) => ({
        ...item,
        selectStatus: false
      }));

      setActiveTags(updatedStatus);

      return;
    }

    if(item && setActiveTags) {
      const tagsCopy = [...tags];
      const index = tagsCopy.findIndex((tag: ITagsItem) => tag.id === item.id);

      if(index >= 0) {
        tagsCopy[index].selectStatus = !tags[index].selectStatus;

        setActiveTags(tagsCopy);

        const ifAnyActive = tagsCopy.find((item: ITagsItem) => item.selectStatus);

        if(ifAnyActive) {
          setShowAll(false);
        } else {
          setShowAll(true);
        }
      }
    }
  };

  return (
    <section>
      <Box
        component="p"
        className="c-font-20-24 c-fw-500 c-font-color"
        mb={ 2 }
      >{ title }</Box>

      <section className={ st["tags-wrapp"]}>
        { type === "active" && (
          <button
            className={ classnames(st.tag, st.tagc, { [st["tag-item-active-all"]]: showAll }, "c-font-14-20 c-font-color") }
            onClick={ () => handleStatus(null) }
          >All</button>
        ) }

        { type === "active" && tags.length > 0 && tags.map((tag: ITagsItem) => (
          <button
            className={ classnames(st.tag, st.tagc, { [st["tag-item-active"]]: tag.selectStatus }, "c-font-14-20 c-font-color") }
            key={ tag.id }
            onClick={ () => handleStatus(tag) }
          >{ tag.title }</button>
        )) }

        { type === "show" && tags.length > 0 && tags.map((tag: ITagsItem) => (
          <p className={ classnames(st.tag, "c-font-14-20 c-font-color") } key={ tag.id }>{ tag.title }</p>
        )) }
      </section>
    </section>
  );
};
