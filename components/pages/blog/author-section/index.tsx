import classnames from "classnames";
import { Box } from "@mui/material";

import Link from "next/link";
import Image from "next/image";

import { IArticleItem, IAuthorItem } from "@models";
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
            src={ author.avatar_urls["96"] }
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

          {/* <Box mt={ 1.25 }>
            <SocialMedia
              size={ author.socials.size }
              align="left"
              instagram={ author.socials.instagram }
              telegram={ author.socials.telegram }
              discord={ author.socials.discord }
              twitter={ author.socials.twitter }
              facebook={ author.socials.facebook }
              reddit={ author.socials.reddit }
              github={ author.socials.github }
              linkedin={ author.socials.linkedin }
              youtube={ author.socials.youtube }
              medium={ author.socials.medium }
              type="secondary"
            />
          </Box> */}
        </section>
      </header>

      {/* { author.articles.length > 0 && type === "links" && (
        <div className={ st.content }>
          { author.articles.map((article: IArticleItem) => (
            <Box
              className="c-font-14-20 c-font-color-10"
              key={ article.id }
              mb={ 2 }
            >
              <p className="c-font-14-20 c-font-color-10">{ article.createdAt }</p>

              <p className="c-font-14-20 c-font-color">{ article.title }</p>
            </Box>
          )) }
        </div>
      ) } */}

      { type === "links" && (
        <footer>
          <Link href={`/authors/${ author.id }`}>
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
