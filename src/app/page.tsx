"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/${siteConfig.defaultLocale}/`);
  }, [router]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        {siteConfig.name}
      </h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        Redirecting to Hong Kong Traditional Chinese...
      </p>
      <div className="mt-6 flex gap-4">
        <Link
          href="/zh-hk/"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          繁體中文 (香港)
        </Link>
        <Link
          href="/en/"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          English
        </Link>
      </div>
    </main>
  );
}
