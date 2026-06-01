import { classNames } from "../../utils/helpers";

export default function PageContainer({ children, className, size = "default" }) {
  const widths = {
    default: "max-w-6xl",
    narrow: "max-w-4xl",
    wide: "max-w-7xl"
  };

  return <div className={classNames("mx-auto w-full px-4 py-10 sm:px-6 lg:px-8", widths[size], className)}>{children}</div>;
}
