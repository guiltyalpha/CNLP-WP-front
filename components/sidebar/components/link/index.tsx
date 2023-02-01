import classnames from "classnames";
import { useContextSelector } from "use-context-selector";

import Link from "next/link";
import { useRouter } from "next/router";

import { Icon } from "@components";
import { AppContext } from "@context";
import { IMenuItem } from "@models";

import { Box } from "@mui/system";

type Props = {
  link: IMenuItem;
  status: "active" | "new" | "soon";
};

export const SLink = ({ link, status }: Props) => {
  const router = useRouter();
  const setIsMenuOpen = useContextSelector(
    AppContext,
    (state) => state.setIsMenuOpen
  );

  return (
    <>
      {(status === "active" || status === "new") && (
        <>
          {link.type === "self" ? (
            <Link href={`${link.path}`}>
              <a
                className={classnames(
                  { active: link.path === router.pathname },
                  "c-button-main c-font-14-24"
                )}
                onClick={() => {
                  if (link.closeMenu && setIsMenuOpen) {
                    setIsMenuOpen(false);
                  }
                }}
              >
                {link.icon && <Icon size="24" name={link.icon} />}

                <span>{link.title}</span>

                {status === "new" && (
                  <Box
                    component="span"
                    className="c-button-disabled-new c-font-12-15"
                    mr={0.01}
                  >
                    NEW
                  </Box>
                )}
              </a>
            </Link>
          ) : (
            <a
              className="c-button-main c-font-14-24"
              href={link.path}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                if (link.closeMenu && setIsMenuOpen) {
                  setIsMenuOpen(false);
                }
              }}
            >
              {link.icon && <Icon size="24" name={link.icon} />}

              <span>{link.title}</span>
            </a>
          )}
        </>
      )}

      {status === "soon" && (
        <p className="c-button-main c-button-disabled c-font-14-24">
          {link.icon && <Icon size="24" name={link.icon} />}

          {link.title}

          <Box
            component="span"
            className="c-button-disabled-soon c-font-12-15"
            mr={0.01}
          >
            SOON
          </Box>
        </p>
      )}
    </>
  );
};
