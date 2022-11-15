import { Box } from "@mui/material";
import classnames from "classnames";
import { DateTime } from "luxon";

import Link from "next/link";
import Image from "next/image";

import { LabelsGroup, Like, Icon } from "@components";
import { IPostItem } from "@models";

import st from "./item.module.css";

type Props = {
  data: IPostItem
}

export const Item = ({
  data,
}: Props) => {
  return (
    <Link href={ `/blog/${ data.slug }` }>
      <a className={ st.wrapper }>
        <div className={ st.image }>
          { data.likes && (
            <div className={ st.like }>
              <Like
                id={ data.postId }
                likes={ data.likes }
              />
            </div>
          ) }

          { data.hasVideo.hasVideo && (
            <div className={ st.video }>
              <Icon
                name="video"
                size="24"
              />
            </div>
          ) }

          { data.featuredImage?.node?.sourceUrl ? (
            <Image
              src={ data.featuredImage?.node?.sourceUrl }
              alt={ data.title || "" }
              objectFit="cover"
              layout="fill"
              placeholder="empty"
              priority={ false }
            />
          ) : (
            <Icon
              name="image-error"
              size="50"
            />
          ) }

          <div className={ st.author }>
            <Box
              className={ st["author-image"] }
              mr={ 1 }
            >
              { data.customAuthors.nodes && data.customAuthors.nodes[0]?.authorsImage?.authorImg?.sourceUrl ? (
                <Image
                  src={ data.customAuthors.nodes && data.customAuthors.nodes[0]?.authorsImage?.authorImg?.sourceUrl }
                  alt={ data.customAuthors.nodes[0]?.name || "" }
                  objectFit="cover"
                  width="24"
                  height="24"
                  placeholder="empty"
                  priority={ false}
                />
              ) : (
                <Icon
                  name="image-error"
                  size="10"
                />
              ) }
            </Box>

            { data.customAuthors.nodes && data.customAuthors.nodes[0]?.name && (
              <p className={ classnames(st["author-text"], "c-font-14-17 c-fw-500 c-font-color") }>{ data.customAuthors.nodes[0]?.name }</p>
            ) }
          </div>
        </div>

        <div className={ st.content }>
          <Box
            className={ classnames(st.header, "c-font-color-10") }
            mb={ .5 }
          >
            { data.dateGmt && (
              <p className="c-font-12-16">{ DateTime.fromISO(`${ data.dateGmt }`).toUTC().toFormat("MMM dd, y") }</p>
            ) }

            { data.readTime.readingTime && (
              <Box
                className="c-font-12-16"
                ml="auto"
              >Read { data.readTime.readingTime } min.</Box>
            ) }
          </Box>

          { data.title && (
            <Box
              component="p"
              className={ classnames(st.title, "c-font-20-24 c-font-color c-fw-500") }
              mb={ .5 }
            >{ data.title }</Box>
          ) }

          { data.excerpt && (
            <Box
              className={ classnames(st.text, "c-font-14-20 c-font-color") }
              mb={ 2 }
              dangerouslySetInnerHTML={ { __html: data.excerpt } }
            />
          ) }

          { data.tags.nodes.length > 0 && (
            <Box
              className={ st.footer }
              mt={ { xs: "auto" } }
            >
              <LabelsGroup labels={ data.tags.nodes.map(tag => tag.name ) } type="slice"/>
            </Box>
          ) }
        </div>
      </a>
    </Link>
  );
};
