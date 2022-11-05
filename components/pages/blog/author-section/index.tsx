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
          <Image
            src={ author?.mediaItems?.nodes[0]?.mediaDetails?.sizes[2]?.sourceUrl }
            alt={ author.name }
            objectFit="cover"
            width="80"
            height="80"
            placeholder="empty"
            priority={ false}
          />
        </Box>


        <section className={ st.inf }>
          { author.name && <p className={ classnames(st["author-text"], "c-font-16-22 c-fw-500 c-font-color") }>{ author.name }</p> }

          <Box mt={ 1.25 }>
            <SocialMedia
              align="left"
              instagram={ author.authorSocialLinks?.instagramUrl }
              twitter={ author.authorSocialLinks?.twitterUrl }
              facebook={ author.authorSocialLinks?.facebookUrl }
              reddit={ author.authorSocialLinks?.redditUrl }
              linkedin={ author.authorSocialLinks?.linkedinUrl }
              type="secondary"
            />
          </Box>
        </section>
      </header>

      { author.posts.nodes.length > 0 && type === "links" && (
        <div className={ st.content }>
          { author.posts.nodes.map((post: IPostItem) => (
            <Box
              className="c-font-14-20 c-font-color-10"
              key={ post.postId }
              mb={ 2 }
            >
              <p className="c-font-14-20 c-font-color-10">{ DateTime.fromISO(`${ post.dateGmt }`).toUTC().toFormat("MMM dd, y") }</p>

              <p className="c-font-14-20 c-font-color">{ post.title }</p>
            </Box>
          )) }
        </div>
      ) }

      { type === "links" && (
        <footer>
          <Link href={`/authors/${ author.slug }`}>
            <a className={ classnames(st.link, "c-font-14-20 c-font-color-10") }>Other articles <Icon style={ { transform: "rotate(90deg)" } } name="arrow-straight" size="16"/></a>
          </Link>
        </footer>
      ) }

      { type === "info" && author.description && (
        <>
          <Box
            className="c-font-16-22 c-font-color-10"
            component="p"
            mb={ 1 }
          >About autor</Box>

          <p className="c-font-16-22 c-font-color">{ author.description }</p>
        </>
      ) }
    </section>
  );
};
