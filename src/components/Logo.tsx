import { Link } from "react-router";
import Icon from "./Icon";

export default function Logo() {
  return (
    <Link to="/">
      <Icon src="/images/logo.svg" />
    </Link>
  );
}
