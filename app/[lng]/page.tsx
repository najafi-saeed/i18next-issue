import Image from "next/image";
import { getT } from "@/i18n.server";

export default async function Home() {
  const { t } = await getT("common");
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="border border-green-200 bg-green-50 min-w-xs text-center py-3">
          <div className="text-gray-400 text-green-400">
            Page: <b>Home</b>
          </div>
          <h1 className="font-bold">{t("hello")}</h1>
        </div>
      </main>
    </div>
  );
}
