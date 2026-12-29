import { notFound } from "next/navigation";
import { STORE_PRODUCTS } from "@/lib/products";
import { fetchLiveProductBySlug } from "@/lib/store-db";
import { CoursePlayer } from "@/components/CoursePlayer";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return STORE_PRODUCTS.filter((p) => p.type === "video-course").map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchLiveProductBySlug(slug);
  if (!product) return { title: "Course Portal | Ajirenike" };
  return buildMetadata({
    title: `Learn: ${product.title} | Ajirenike`,
    description: product.subtitle,
    path: `/learn/${product.slug}`,
    noIndex: true,
  });
}

export default async function LearnCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchLiveProductBySlug(slug);
  if (!product || product.type !== "video-course") notFound();

  return <CoursePlayer product={product} />;
}
