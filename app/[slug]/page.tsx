export function generateStaticParams() {
  return Array.from({ length: 60 }, (_, i) => ({ slug: `a${i + 1}` }));
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (<main className="card"><h1 className="title">{slug}</h1><p className="body">tiny content</p></main>);
}
