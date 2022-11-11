import { Backdrop, CircularProgress } from "@mui/material";

type Props = {
  backgroundColor?: string
}

export const Loader = ({
  backgroundColor,
}: Props) => {
  return (
    <>
      <Backdrop
        sx={ {
          color: "var(--scrollbar-background-color)",
          backgroundColor: backgroundColor,
          position: "absolute",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        } }
        open={ true }
        transitionDuration={ 0 }
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </>
  );
};

Loader.defaultProps = {
  backgroundColor: "var(--app-background-color)",
} as Partial<Props>;
