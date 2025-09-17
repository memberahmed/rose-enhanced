"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");

  useEffect(() => {
    // Log the error to tracking service
    console.error("Global Error Caught:", error);
  }, [error]);

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="text-center p-6 bg-white shadow-lg rounded-2xl max-w-md">
        <h2 className="text-2xl font-bold text-red-600 mb-4">{t("title")}</h2>
        <p className="text-gray-600 mb-6">{error.message || t("subtitle")}</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          {t("tray-again")}
        </button>
      </div>
    </section>
  );
}
