import { Box } from "@mui/material";
import classnames from "classnames";
import { DateTime } from "luxon";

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
  // TODO update here
  // need author:
  // image
  // name

  // need post:
  // image
  // likes
  // time to read
  // has video

  return (
    <Link href={ `/blog/${ data.id }` }>
      <a className={ st.wrapper }>
        <div className={ st.image }>
          <div className={ st.like }>
            <Like
              id="2"
              likes={ 5 }
            />
          </div>

          { data.hasVideo && (
            <div className={ st.video }>
              <Icon
                name="video"
                size="24"
              />
            </div>
          ) }

          {/* <Image
            src={ data.image }
            alt={ data.title.rendered }
            objectFit="cover"
            layout="fill"
            placeholder="empty"
            priority={ false }
          /> */}

          <div className={ st.author }>
            {/* <Box
              className={ st["author-image"] }
              mr={ 1 }
            >
              <Image
                src={ data.author.image["24"] }
                alt={ data.author.name }
                objectFit="cover"
                width="24"
                height="24"
                placeholder="empty"
                priority={ false}
              />
            </Box> */}

            { data.author.name && <p className={ classnames(st["author-text"], "c-font-14-17 c-fw-500 c-font-color") }>{ data.author.name }</p> }
          </div>
        </div>

        <div className={ st.content }>
          <Box
            className={ classnames(st.header, "c-font-color-10") }
            mb={ .5 }
          >
            { data.date  && (
              <p className="c-font-12-16">{ DateTime.fromISO(`${ data.date }`).toUTC().toFormat("MMM dd, y") }</p>
            ) }

            { data.timeToRead && (
              <Box
                className="c-font-12-16"
                ml="auto"
              >Read { data.timeToRead } min.</Box>
            ) }
          </Box>

          { data.title.rendered && (
            <Box
              component="p"
              className={ classnames(st.title, "c-font-20-24 c-font-color c-fw-500") }
              mb={ .5 }
            >{ data.title.rendered }</Box>
          ) }

          { data.excerpt.rendered && (
            <Box
              className={ classnames(st.text, "c-font-14-20 c-font-color") }
              mb={ 2 }
              dangerouslySetInnerHTML={ { __html: data.excerpt.rendered } }
            />
          ) }

          {/* { data.tags.length > 0 && (
            <Box mt="auto">
              <LabelsGroup labels={ data.tags }/>
            </Box>
          ) } */}
        </div>
      </a>
    </Link>
  );
};
