import classnames from "classnames";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

import Link from "next/link";
import Image from "next/image";

import { IAuthorItem, IPostItem } from "@models";
import { Icon, SocialMedia } from "@components";

import st from "./author.module.css";

type Props = {
  author: IAuthorItem
  type: "info" | "links"
}

export const AuthorSection = ({
  author,
  type,
}: Props) => {
  return (
    <section className={ st.wrapper }>
      <header className={ st.author }>
        <Box
          className={ st["author-image"] }
          mr={ 1.5 }
        >
          { author.authorsImage.authorImg?.mediaDetails.sizes[3].sourceUrl ? (
            <Image
              src={ author.authorsImage.authorImg?.mediaDetails.sizes[3].sourceUrl }
              alt={ author.name || "" }
              objectFit="cover"
              width="80"
              height="80"
              placeholder="empty"
              priority={ false}
            />
          ) : (
            <Icon
              name="image-error"
              size="30"
            />
          ) }
        </Box>


        <section className={ st.inf }>
          { author.name && <p className={ classnames(st["author-text"], "c-font-16-22 c-fw-500 c-font-color") }>{ author.name }</p> }

          <Box mt={ 1.25 }>
            <SocialMedia
              align="left"
              instagram={ author.authorsSocialLinks?.instagramUrl }
              twitter={ author.authorsSocialLinks?.twitterUrl }
              facebook={ author.authorsSocialLinks?.facebookUrl }
              reddit={ author.authorsSocialLinks?.redditUrl }
              linkedin={ author.authorsSocialLinks?.linkedinUrl }
              type="secondary"
            />
          </Box>
        </section>
      </header>

      { author.posts?.nodes && author.posts?.nodes.length > 0 && type === "links" && (
        <div className={ classnames({ [st.content]: author.posts.nodes.length > 3 }) }>
          { author.posts?.nodes.slice(0, 3).map((post: IPostItem) => (
            <Link
              href={`/blog/${ post.slug }`}
              key={ post.postId }
            >
              <a className={ classnames(st.item, "c-font-14-20 c-font-color-10") }>
                <p className="c-font-14-20 c-font-color-10">{ DateTime.fromISO(`${ post.dateGmt }`).toUTC().toFormat("MMM dd, y") }</p>

                <p className="c-font-14-20 c-font-color">{ post.title }</p>
              </a>
            </Link>
          )) }
        </div>
      ) }

      { author.posts?.nodes && author.posts?.nodes.length > 3 &&  type === "links" && (
        <Box
          className={ st.footer }
          component="footer"
          mt={ 2 }
        >
          <Link href={`/authors/${ author.slug }`}>
            <a className={ classnames(st.link, "c-font-14-20 c-font-color-10") }>Other articles <Icon style={ { transform: "rotate(90deg)" } } name="arrow-straight" size="16"/></a>
          </Link>
        </Box>
      ) }

      { author.posts?.nodes && author.posts?.nodes.length < 3 &&  type === "links" && (
        <Box
          className={ classnames({ [st.footer]: author.posts?.nodes && author.posts?.nodes.length > 0 }) }
          component="footer"
          mt={ { xs: author.posts?.nodes && author.posts?.nodes.length > 0 ? 2 : 0 } }
        >
          <Link href={`/authors/${ author.slug }`}>
            <a className={ classnames(st.link, "c-font-14-20 c-font-color-10") }>Author page <Icon style={ { transform: "rotate(90deg)" } } name="arrow-straight" size="16"/></a>
          </Link>
        </Box>
      ) }

      { type === "info" && (
        <>
          <Box
            className="c-font-16-22 c-font-color-10"
            component="p"
          >About author</Box>

          <Box
            className="c-font-16-22 c-font-color"
            component="p"
            mt={ 1 }
          >{ author.description ? author.description : "..."  }</Box>
        </>
      ) }
    </section>
  );
};
