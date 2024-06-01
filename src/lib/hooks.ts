import React from "react";

export function useOutsideClick<Element extends HTMLElement>(
  callback: () => void,
) {
  const ref = React.useRef<Element>(null);

  React.useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        ref.current &&
        event.target instanceof Node &&
        !ref.current.contains(event.target)
      ) {
        callback();
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [ref, callback]);

  return ref;
}
