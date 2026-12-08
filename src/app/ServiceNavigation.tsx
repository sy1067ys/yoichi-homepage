import { useEffect, useRef } from "react";
import { businessMatchingPath } from "./BusinessMatchingPage";
import { digitalSupportPath } from "./DigitalSupportPage";
import "./service-navigation.css";

const serviceLinks = [
  { label: "サービス一覧", href: "/#services" },
  { label: "デジタルサポート", href: digitalSupportPath, page: "digital-support" },
  { label: "ビジネスマッチング", href: businessMatchingPath, page: "business-matching" },
];

type ServiceNavigationProps = {
  currentPage: string;
  summaryClassName: string;
  onSelect: () => void;
};

export default function ServiceNavigation({ currentPage, summaryClassName, onSelect }: ServiceNavigationProps) {
  const disclosure = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      const menu = disclosure.current;
      if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  return (
    <details
      ref={disclosure}
      className="hm-service-navigation"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.currentTarget.open = false;
          summary.current?.focus();
        }
      }}
    >
      <summary ref={summary} className={`${summaryClassName} hm-service-toggle`}>サービス</summary>
      <ul className="hm-service-menu" role="list">
        {serviceLinks.map(({ label, href, page }) => (
          <li key={href}>
            <a href={href} aria-current={currentPage === page ? "page" : undefined} onClick={() => {
              if (disclosure.current) disclosure.current.open = false;
              onSelect();
            }}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
