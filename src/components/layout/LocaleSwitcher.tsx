import { useLocale } from "next-intl";

import Dropdown, { DropdownProps } from "@/src/components/action/Dropdown";
import { localeFlags } from "@/src/lib/locales";
import { usePathname, useRouter } from "@/src/navigation";

export default function LocaleSwitcher({
  ...props
}: Omit<DropdownProps, "label" | "children">) {
  const pathname = usePathname();
  const router = useRouter();
  const currentLocale = useLocale();

  return (
    <Dropdown {...props} label={localeFlags[currentLocale]}>
      {Object.entries(localeFlags)
        .filter(([locale, _]) => locale !== currentLocale)
        .map(([locale, flag]) => (
          <button
            key={locale}
            onClick={() => router.replace(pathname, { locale })}
            className="text-xl"
          >
            {flag}
          </button>
        ))}
    </Dropdown>
  );
}
