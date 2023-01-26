import { Box } from "@mui/material";
import classnames from "classnames";
import { DateTime } from "luxon";

import Link from "next/link";
import Image from "next/image";

import { LabelsGroup, Like, Icon } from "@components";
import { IPostItem } from "@models";

type Props = {
  data: IPostItem;
};

import st from "./item.module.css";

export const Item = ({ data }: Props) => {
  return (
    <Link href={`/${data.slug}`}>
      <a className={st.wrapper}>
        <div className={st.image}>
          {data.featuredImage?.node?.sourceUrl ? (
            <Image
              src={data.featuredImage?.node?.sourceUrl}
              alt={data.title || ""}
              objectFit="cover"
              layout="fill"
              placeholder="empty"
              priority={false}
            />
          ) : (
            <Icon name="image-error" size="80" />
          )}
        </div>

        <section className={st.content}>
          <Box
            component="header"
            className={classnames(st.header, "c-font-color-10")}
            mb={{ xs: 0.5, md: 0 }}
          >
            {data.dateGmt && (
              <p className="c-font-12-16">
                {DateTime.fromISO(`${data.dateGmt}`)
                  .toUTC()
                  .toFormat("MMM dd, y")}
              </p>
            )}

            {data.dateGmt && data.readTime?.readingTime && (
              <Box
                className={classnames(st.decor, "c-font-24-24 c-font-color-11")}
                component="span"
                mx={1}
              ></Box>
            )}

            {data.readTime.readingTime && (
              <Box className="c-font-12-16">
                Read {data.readTime.readingTime} min.
              </Box>
            )}

            {data.likes && (
              <Box className={st.like} ml="auto">
                <Like id={data.postId} likes={data.likes} />
              </Box>
            )}
          </Box>

          <div className={st.author}>
            <Box className={st["author-image"]} mr={1.5}>
              {data.customAuthors.nodes &&
              data.customAuthors.nodes[0] &&
              data.customAuthors.nodes[0].authorsImage?.authorImg?.sourceUrl ? (
                  <Image
                    src={
                      data.customAuthors.nodes[0].authorsImage?.authorImg
                        ?.sourceUrl
                    }
                    alt={data.customAuthors.nodes[0]?.name || ""}
                    objectFit="cover"
                    width="48"
                    height="48"
                    placeholder="empty"
                    priority={false}
                  />
                ) : (
                  <Icon name="image-error" size="20" />
                )}
            </Box>

            {data.customAuthors.nodes && data.customAuthors.nodes[0]?.name && (
              <p
                className={classnames(
                  st["author-text"],
                  "c-font-20-24 c-fw-500 c-font-color"
                )}
              >
                {data.customAuthors.nodes[0]?.name}
              </p>
            )}
          </div>

          <Box className={st.info} mb={{ xs: 2, sm: 0 }}>
            {data.title && (
              <Box
                component="h2"
                className={classnames(
                  st.title,
                  "c-font-20-24 c-md-font-32-38 c-fw-500 c-font-color"
                )}
                mb={{ xs: 0.5, md: 1.5 }}
              >
                {data.title}
              </Box>
            )}

            {data.excerpt && (
              <Box
                className={classnames(
                  st.text,
                  "c-font-14-20 c-md-font-16-22 c-font-color"
                )}
                mb={{ xs: 2, sm: 0 }}
                dangerouslySetInnerHTML={{ __html: data.excerpt }}
              />
            )}
          </Box>

          {data.tags.nodes.length > 0 && (
            <Box className={st.footer} mt={{ xs: "auto", md: 0 }}>
              <LabelsGroup
                labels={data.tags.nodes.map((tag) => tag.name)}
                type="slice"
              />
            </Box>
          )}
        </section>
      </a>
    </Link>
  );
};
