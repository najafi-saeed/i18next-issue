"use client";
import { usePathname, useRouter } from "next/navigation";

export function LanguageSwitcher({
  supportedLngs,
}: {
  supportedLngs: string[];
}) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (locale: string) => {
    const segments = pathname.split("/");
    segments[1] = locale;
    router.push(segments.join("/"));
  };

  return (
    <div>
      {supportedLngs.map((lng) => (
        <button
          key={lng}
          onClick={() => switchLocale(lng)}
          className="mx-2 border border-gray-200 px-2 rounded-md cursor-pointer hover:bg-gray-100"
        >
          {lng}
        </button>
      ))}
    </div>
  );
}
