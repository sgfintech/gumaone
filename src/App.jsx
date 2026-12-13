import { lazy, Suspense } from "react";
import EnglishApp from "@/EnglishApp";
import { LanguageProvider, useLanguage } from "@/lib/LanguageContext";

const TaglishApp = lazy(() => import("@/tl/App"));

function LanguageGate() {
  const { lang } = useLanguage();
  if (lang === "tl") {
    return (
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <TaglishApp />
      </Suspense>
    );
  }
  return <EnglishApp />;
}

export default function App() {
  return (
    <LanguageProvider>
      <LanguageGate />
    </LanguageProvider>
  );
}
