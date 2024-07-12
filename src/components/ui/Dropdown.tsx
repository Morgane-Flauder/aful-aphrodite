import { useState } from "react";
import { Dropdown as DaisyDropdown, Menu } from "react-daisyui";

import { useOutsideClick } from "@/src/lib/hooks";
import { cn } from "@/src/lib/utils";

export type DropdownProps = {
  label: string;
  menu?: boolean;
  top?: boolean;
  color?: string;
  children: React.ReactNode[];
};
export default function Dropdown({
  label,
  menu,
  top,
  color,
  children,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useOutsideClick<HTMLDivElement>(() => setOpen(false));
  const toggleOpen = () => setOpen(!open);

  const StyledDropdown = ({ children }: { children: React.ReactNode }) =>
    menu ? (
      <Menu.Dropdown
        ref={dropdownRef}
        open={open}
        label={label}
        onClick={toggleOpen}
        className={cn(
          "btn no-animation btn-sm font-normal",
          color ? `btn-${color}` : "btn-ghost",
        )}
      >
        {children}
      </Menu.Dropdown>
    ) : (
      <DaisyDropdown
        vertical={top ? "top" : "bottom"}
        ref={dropdownRef}
        open={open}
      >
        <DaisyDropdown.Details.Toggle
          onClick={toggleOpen}
          className="btn-ghost text-xl"
        >
          {label}
        </DaisyDropdown.Details.Toggle>
        {children}
      </DaisyDropdown>
    );

  return (
    <StyledDropdown>
      <DaisyDropdown.Menu
        className={cn("absolute z-50", color ? `bg-base-300` : "bg-base-300")}
      >
        {children.map((child, index) => (
          <div
            className={cn(
              "btn no-animation btn-sm my-1 justify-start",
              color ? `btn-${color}` : "btn-ghost",
              "w-fit font-normal sm:w-auto sm:text-nowrap",
            )}
            key={index}
          >
            {child}
          </div>
        ))}
      </DaisyDropdown.Menu>
    </StyledDropdown>
  );
}
