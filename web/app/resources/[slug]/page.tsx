import { ArticlePage } from "@/components/articles";
import { resourceArticles as all } from "@/lib/articles";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => all.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) { const { slug } = await params; const a = all.find((x) => x.slug === slug); return { title: a?.title, description: a?.excerpt }; }
export default async function Page({ params }: P) { return <ArticlePage base="resources" all={all} slug={(await params).slug} />; }
