import * as React from "react";

type SlotProps = {
  children?: React.ReactNode;
  className?: string;
  [key: string]: any;
};

export const Slot: React.FC<SlotProps> = ({
  children,
  ...props
}: SlotProps) => {
  // Only accept a single React element as a child at runtime
  const child = React.Children.only(
    children as React.ReactNode
  ) as React.ReactElement | null;
  if (!child || typeof child !== "object" || !("props" in child)) return null;
  const mergedClassName = [
    props?.className,
    (child.props && (child.props as any).className) || "",
  ]
    .filter(Boolean)
    .join(" ");
  return React.cloneElement(
    child as React.ReactElement<any>,
    { ...(props as any), className: mergedClassName } as any
  );
};

export default Slot;
