import { useState } from "react";
import { Dropdown as DaisyDropdown, Menu } from "react-daisyui";

import { useOutsideClick } from "@/src/lib/hooks";

export type DropdownProps = {
  label: string;
  menu?: boolean;
  top?: boolean;
  children: React.ReactNode[];
};
export default function Dropdown({
  label,
  menu,
  top,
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
      <DaisyDropdown.Menu className="absolute bg-base-300">
        {children.map((child, index) => (
          <Menu.Item key={index}>{child}</Menu.Item>
        ))}
      </DaisyDropdown.Menu>
    </StyledDropdown>
  );
}
