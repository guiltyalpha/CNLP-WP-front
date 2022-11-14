import st from "./breascrumbs.module.css";

interface ILink {
  id: number
  title: string
  link: string
}

type Props = {
  links: ILink[]
}

export const BreadCrumbs = ({
  links,
}: Props) => {
  return (
    <ul className={ st.wrapper }>
      { links.map((link: ILink) => (
        <li key={ link.id }>{ link.title }</li>
      )) }
    </ul>
  );
};
