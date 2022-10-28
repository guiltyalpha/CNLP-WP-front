import { Box } from "@mui/material";
import classnames from "classnames";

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
  return (
    <Link href={ `project/${ data.linkTitle }` }>
      <a className={ st.wrapper }>
        <div className={ st.like }>
          <Like
            id="2"
            likes={ data.likes }
          />
        </div>

        <div className={ st.video }>
          <Icon
            name="video"
            size="24"
          />
        </div>

        { data.image && (
          <div className={ st.image }>
            <Image
              src={ data.image }
              alt={ data.projectName }
              objectFit="cover"
              layout="fill"
              placeholder="empty"
              priority={ false }
            />
          </div>
        ) }

        <section className={ st.content }>
          <Box
            component="header"
            className={ classnames(st.header, "c-font-color-10") }
            mb={ { xs: .5, md: 0 } }
          >
            <p className="c-font-12-16 c-sm-font-14-20">Apr 12, 2022</p>

            <Box
              className="c-font-12-16 c-sm-font-14-20"
              ml="auto"
            >Read 7 min.</Box>
          </Box>

          <div className={ st.author }>
            <Box
              className={ st["author-image"] }
              mr={ 1.5 }
            >
              <Image
                src={ data.authorImage }
                alt={ data.author }
                objectFit="cover"
                width="48"
                height="48"
                placeholder="empty"
                priority={ false}
              />
            </Box>

            <p className={ classnames(st["author-text"], "c-font-20-24 c-fw-500 c-font-color") }>Christina Solomonova</p>
          </div>

          <Box
            className={ st.info }
            mb={ { xs: 2, md: 0 } }
          >
            <Box
              component="h2"
              className={ classnames( st.title, "c-font-20-24 c-md-font-32-38 c-fw-500 c-font-color") }
              mb={ { xs: .5, md: 1.5 } }
            >AirNFTs integrates FIO protocol for the enhanced user experience</Box>

            <p className={ classnames( st.text, "c-font-14-20 c-md-font-16-22 c-font-color") }>Learn about FIO NFT signatures and how they will help artists prevent NFT forgeries and protect permanence on our NFT marketplace.</p>
          </Box>

          <Box
            className={ st.footer }
            mt={ { xs: "auto", md: 0 } }
          >
            <LabelsGroup labels={ data.tags } type="slice"/>
          </Box>
        </section>
      </a>
    </Link>
  );
};
