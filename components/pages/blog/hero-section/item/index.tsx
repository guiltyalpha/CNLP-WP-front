import { Box } from "@mui/material";
import classnames from "classnames";
import { DateTime } from "luxon";

import Link from "next/link";
import Image from "next/image";

import { LabelsGroup, Like, Icon } from "@components";
import { IPostItem } from "@models";

type Props = {
  data: IPostItem
}

import st from "./item.module.css";

export const Item = ({
  data,
}: Props) => {
  return (
    <Link href={ `blog/${ data.slug }` }>
      <a className={ st.wrapper }>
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

        <div className={ st.image }>
          { data.featuredImage?.node?.mediaDetails?.sizes[1].sourceUrl ? (
            <Image
              src={ data.featuredImage.node.mediaDetails.sizes[1].sourceUrl }
              alt={ data.title || "" }
              objectFit="cover"
              layout="fill"
              placeholder="empty"
              priority={ false }
            />
          ) : (
            <Icon
              name="image-error"
              size="80"
            />
          ) }
        </div>

        <section className={ st.content }>
          <Box
            component="header"
            className={ classnames(st.header, "c-font-color-10") }
            mb={ { xs: .5, md: 0 } }
          >
            { data.dateGmt && (
              <p className="c-font-12-16 c-sm-font-14-20">{ DateTime.fromISO(`${ data.dateGmt }`).toUTC().toFormat("MMM dd, y") }</p>
            ) }

            { data.readTime.readingTime && (
              <Box
                className="c-font-12-16"
                ml="auto"
              >Read { data.readTime.readingTime } min.</Box>
            ) }
          </Box>

          <div className={ st.author }>
            <Box
              className={ st["author-image"] }
              mr={ 1.5 }
            >
              { data.customAuthors.nodes && data.customAuthors.nodes[0]?.authorsImage.authorImg?.mediaDetails?.sizes[3].sourceUrl ? (
                <Image
                  src={ data.customAuthors.nodes[0]?.authorsImage.authorImg?.mediaDetails.sizes[3].sourceUrl }
                  alt={ data.customAuthors.nodes[0]?.name || "" }
                  objectFit="cover"
                  width="48"
                  height="48"
                  placeholder="empty"
                  priority={ false}
                />
              ) : (
                <Icon
                  name="image-error"
                  size="20"
                />
              ) }
            </Box>

            { data.customAuthors.nodes && data.customAuthors.nodes[0]?.name && (
              <p className={ classnames(st["author-text"], "c-font-20-24 c-fw-500 c-font-color") }>{ data.customAuthors.nodes[0]?.name }</p>
            ) }
          </div>

          <Box
            className={ st.info }
            mb={ { xs: 2, md: 0 } }
          >
            { data.title && (
              <Box
                component="h2"
                className={ classnames( st.title, "c-font-20-24 c-md-font-32-38 c-fw-500 c-font-color") }
                mb={ { xs: .5, md: 1.5 } }
              >{ data.title }</Box>
            ) }

            { data.excerpt && (
              <Box
                className={ classnames(st.text, "c-font-14-20 c-md-font-16-22 c-font-color") }
                mb={ 2 }
                dangerouslySetInnerHTML={ { __html: data.excerpt } }
              />
            ) }
          </Box>

          { data.tags.nodes.length > 0 && (
            <Box
              className={ st.footer }
              mt={ { xs: "auto", md: 0 } }
            >
              <LabelsGroup labels={ data.tags.nodes.map(tag => tag.name ) } type="slice"/>
            </Box>
          ) }
        </section>
      </a>
    </Link>
  );
};
