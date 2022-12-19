import classnames from "classnames";

import { ISocials } from "@models";

import { Icon } from "../UI/icon";

import st from "./social-media.module.css";

export const SocialMedia = ({
  color,
  align,
  size,
  instagram,
  telegram,
  discord,
  twitter,
  web,
  facebook,
  reddit,
  youtube,
  medium,
  github,
  linkedin,
  type,
  tiktok,
}: ISocials) => {
  return (
    <ul
      className={ classnames(st["social-network"], st[align || "right"], st[type], "c-flex") }
      style={ { color: color } }
    >
      { web && (
        <li>
          <a
            href={ web }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="web"
            />
          </a>
        </li>
      ) }

      { instagram && (
        <li>
          <a
            href={ instagram }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="instagram"
            />
          </a>
        </li>
      ) }

      { telegram && (
        <li>
          <a
            href={ telegram }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="telegram"
            />
          </a>
        </li>
      ) }

      { discord && (
        <li>
          <a
            href={ discord }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="discord"
            />
          </a>
        </li>
      ) }

      { twitter && (
        <li>
          <a
            href={ twitter }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="twitter"
            />
          </a>
        </li>
      ) }

      { facebook && (
        <li>
          <a
            href={ facebook }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="facebook"
            />
          </a>
        </li>
      ) }

      { reddit && (
        <li>
          <a
            href={ reddit }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="reddit"
            />
          </a>
        </li>
      ) }

      { github && (
        <li>
          <a
            href={ github }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="github"
            />
          </a>
        </li>
      ) }

      { linkedin && (
        <li>
          <a
            href={ linkedin }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="linkedin"
            />
          </a>
        </li>
      ) }

      { youtube && (
        <li>
          <a
            href={ youtube }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              size={ size }
              name="youtube"
            />
          </a>
        </li>
      ) }

      { medium && (
        <li>
          <a
            href={ medium }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              height={ size }
              width={ +size + 8 }
              name="medium"
            />
          </a>
        </li>
      ) }
      { tiktok && (
        <li>
          <a
            href={ tiktok }
            target="_blank"
            rel="noreferrer"
          >
            <Icon
              className="c-vertical-middle"
              height={ size }
              width={ +size + 8 }
              name="tiktok"
            />
          </a>
        </li>
      ) }
    </ul>
  );
};

SocialMedia.defaultProps = {
  align: "right",
  type: "primary",
} as Partial<ISocials>;
