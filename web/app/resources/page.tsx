import { ArticleIndex } from "@/components/articles";
import { resourceArticles, resourceCats } from "@/lib/articles";
export const metadata = { title: "Resources" };
export default function Page({ searchParams }: { searchParams: Promise<{ category?: string; page?: string }> }) {
  return <ArticleIndex base="resources" title="Resource Hub for Caregivers" text="Practical caregiving tips, cost guides and stories for families." cats={resourceCats} all={resourceArticles} search={searchParams} />;
}
