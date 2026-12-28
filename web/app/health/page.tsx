import { ArticleIndex } from "@/components/articles";
import { healthArticles, healthCats } from "@/lib/articles";
export const metadata = { title: "Health A-Z" };
export default function Page({ searchParams }: { searchParams: Promise<{ category?: string; page?: string }> }) {
  return <ArticleIndex base="health" title="Health & Wellness Hub" text="Clear guides to common conditions, symptoms and treatments." cats={healthCats} all={healthArticles} search={searchParams} />;
}
