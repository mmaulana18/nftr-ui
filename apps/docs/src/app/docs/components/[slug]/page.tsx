import { notFound } from 'next/navigation';
import { ComponentDocView } from '@/components/component-doc-view';
import { COMPONENT_SLUGS, type ComponentSlug } from '@/data/component-slugs';

export function generateStaticParams() {
  return COMPONENT_SLUGS.map(slug => ({ slug }));
}

export default async function DynamicComponentDocPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!COMPONENT_SLUGS.includes(slug as ComponentSlug)) {
    notFound();
  }
  return <ComponentDocView slug={slug} />;
}
