import { notFound } from "next/navigation";
import { getProductBySlug, STORE_PRODUCTS } from "@/lib/products";
import { CoursePlayer } from "@/components/CoursePlayer";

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
  const product = getProductBySlug(slug);
  if (!product) return { title: "Course Portal | Ajirenike" };
  return {
    title: `Learn: ${product.title} | Ajirenike`,
    description: product.subtitle,
  };
}

export default async function LearnCoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || product.type !== "video-course") notFound();

  return <CoursePlayer product={product} />;
}
