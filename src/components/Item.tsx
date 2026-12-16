import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router";

type Props = {
  href: string;
  title: string;
  description?: ReactNode;
  icon: string | ReactElement;
  year?: string;
};

export function Item({ href, title, description, icon, year }: Props) {
  return (
    <li className="relative -mx-2.5 flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 py-2 text-[15px] leading-snug hover:bg-neutral-50 focus-within:bg-neutral-50">
      <span
        aria-hidden
        className="grid size-6 shrink-0 place-items-center overflow-hidden rounded-md bg-white text-base shadow-xs ring-1 ring-black/10"
      >
        {typeof icon === "string" ? <img src={icon} width="24" height="24" alt="" /> : icon}
      </span>
      <div>
        <Link to={href} className="font-semibold after:absolute after:inset-0">
          {title}
        </Link>
        {description && (
          <span className="block text-neutral-600 min-[540px]:ml-2 min-[540px]:inline">{description}</span>
        )}
      </div>
      {year && <span className="ml-auto text-sm text-neutral-500">{year}</span>}
    </li>
  );
}
