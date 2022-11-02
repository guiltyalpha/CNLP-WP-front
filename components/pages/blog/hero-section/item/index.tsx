import { Box } from "@mui/material";
import classnames from "classnames";
import { DateTime } from "luxon";

import Link from "next/link";
import Image from "next/image";

import { LabelsGroup, Like, Icon } from "@components";
import { IBlogHeroSectionData } from "@models";

type Props = {
  data: IBlogHeroSectionData
}

import st from "./item.module.css";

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
    <Link href={ `blog/${ data.id }` }>
      <a className={ st.wrapper }>
        <div className={ st.like }>
          <Like
            id="2"
            likes={ data.likes }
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

        {/* { data.image && (
          <div className={ st.image }>
            <Image
              src={ data.image }
              alt={ data.title.rendered }
              objectFit="cover"
              layout="fill"
              placeholder="empty"
              priority={ false }
            />
          </div>
        ) } */}

        <section className={ st.content }>
          <Box
            component="header"
            className={ classnames(st.header, "c-font-color-10") }
            mb={ { xs: .5, md: 0 } }
          >
            { data.date && (
              <p className="c-font-12-16 c-sm-font-14-20">{ DateTime.fromISO(`${ data.date }`).toUTC().toFormat("MMM dd, y") }</p>
            ) }

            { data.timeToRead && (
              <Box
                className="c-font-12-16"
                ml="auto"
              >Read { data.timeToRead } min.</Box>
            ) }
          </Box>

          <div className={ st.author }>
            {/* <Box
              className={ st["author-image"] }
              mr={ 1.5 }
            >
              <Image
                src={ data.author.image["48"] }
                alt={ data.author.name }
                objectFit="cover"
                width="48"
                height="48"
                placeholder="empty"
                priority={ false}
              />
            </Box> */}

            { data.author.name && (
              <p className={ classnames(st["author-text"], "c-font-20-24 c-fw-500 c-font-color") }>{ data.author.name }</p>
            ) }
          </div>

          <Box
            className={ st.info }
            mb={ { xs: 2, md: 0 } }
          >
            { data.title.rendered && (
              <Box
                component="h2"
                className={ classnames( st.title, "c-font-20-24 c-md-font-32-38 c-fw-500 c-font-color") }
                mb={ { xs: .5, md: 1.5 } }
              >{ data.title.rendered }</Box>
            ) }

            { data.excerpt.rendered && (
              <Box
                className={ classnames(st.text, "c-font-14-20 c-md-font-16-22 c-font-color") }
                mb={ 2 }
                dangerouslySetInnerHTML={ { __html: data.excerpt.rendered } }
              />
            ) }
          </Box>

          {/* { data.tags.length > 0 && (
            <Box
              className={ st.footer }
              mt={ { xs: "auto", md: 0 } }
            >
              <LabelsGroup labels={ data.tags } type="slice"/>
            </Box>
          ) } */}
        </section>
      </a>
    </Link>
  );
};
