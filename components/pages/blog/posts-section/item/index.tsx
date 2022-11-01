import { Box } from "@mui/material";
import classnames from "classnames";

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
    <Link href={ `/blog/${ data.linkTitle }` }>
      <a className={ st.wrapper }>
        <div className={ st.image }>
          <div className={ classnames(st.like, st["like-desctop"]) }>
            <Like
              id="2"
              likes={ 5 }
            />
          </div>

          <div className={ classnames(st.video, st["video-desctop"])  }>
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

          <div className={ classnames(st.author, st["author-desctop"]) }>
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
            <div className={ st.data }>
              <p className="c-font-12-16">Apr 12, 2022</p>

              <Box
                className={ classnames( st.decor, "c-font-24-24 c-font-color-11") }
                component="span"
                mx={ 1 }
              ></Box>

              <Box
                className="c-font-12-16"
                ml="auto"
              >Read 7 min.</Box>
            </div>

            <div className={ st.soc }>
              <div className={ classnames(st.video, st["video-mobile"])  }>
                <Icon
                  name="video"
                  size="24"
                />
              </div>

              <div className={ classnames(st.like, st["like-mobile"]) }>
                <Like
                  id="2"
                  likes={ 5 }
                />
              </div>
            </div>
          </Box>

          { data.title && (
            <Box
              component="p"
              className={ classnames(st.title, "c-font-20-24 c-font-color c-fw-500") }
              mb={ .5 }
            >{ data.title }</Box>
          ) }

          <div className={ classnames(st.author, st["author-mobile"]) }>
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
