import { Box } from "@mui/material";
import classnames from "classnames";

import Link from "next/link";
import Image from "next/image";

import { LabelsGroup, Like, Icon } from "@components";
import { IBlogHighlightItem } from "@models";

import st from "./item.module.css";

type Props = {
  data: IBlogHighlightItem
}

export const Item = ({
  data,
}: Props) => {
  return (
    <Link href={ `/loyalty/${ data.linkTitle }` }>
      <a className={ st.wrapper }>
        <div className={ st.image }>
          <div className={ st.like }>
            <Like
              id="2"
              likes={ 5 }
            />
          </div>

          <div className={ st.video }>
            <Icon
              name="video"
              size="24"
            />
          </div>

          <Image
            src={ data.image }
            alt={ data.title }
            objectFit="cover"
            layout="fill"
            placeholder="empty"
            priority={ false }
          />

          <div className={ st.author }>
            <Box
              className={ st["author-image"] }
              mr={ 1 }
            >
              <Image
                src={ data.authorImage }
                alt={ data.author }
                objectFit="cover"
                width="24"
                height="24"
                placeholder="empty"
                priority={ false}
              />
            </Box>

            { data.author && <p className={ classnames(st["author-text"], "c-font-14-17 c-fw-500 c-font-color") }>{ data.author }</p> }
          </div>
        </div>

        <div className={ st.content }>
          <Box
            className={ classnames(st.header, "c-font-color-10") }
            mb={ .5 }
          >
            <p className="c-font-12-16">Apr 12, 2022</p>

            <Box
              className="c-font-12-16"
              ml="auto"
            >Read 7 min.</Box>
          </Box>

          { data.title && (
            <Box
              component="p"
              className={ classnames(st.title, "c-font-20-24 c-font-color c-fw-500") }
              mb={ .5 }
            >{ data.title }</Box>
          ) }

          { data.description && (
            <Box
              component="p"
              className={ classnames(st.text, "c-font-14-20 c-font-color") }
              mb={ 2 }
            >{ data.description }</Box>
          ) }

          { data.tags.length > 0 && (
            <Box mt="auto">
              <LabelsGroup labels={ data.tags }/>
            </Box>
          ) }
        </div>
      </a>
    </Link>
  );
};
