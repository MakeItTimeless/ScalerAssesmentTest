import { notFound } from 'next/navigation';
import { roadmaps, type Roadmap } from '@/lib/data';
import { RoadmapDisplay } from '@/components/RoadmapDisplay';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function RoadmapPage({ params }: { params: { career: string } }) {
  const roadmap = roadmaps[params.career] as Roadmap | undefined;

  if (!roadmap) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 sm:px-6 lg:px-8">
      <Button asChild variant="ghost" className="mb-8 -ml-4">
        <Link href="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Assessment
        </Link>
      </Button>
      <RoadmapDisplay roadmap={roadmap} />
    </div>
  );
}

export async function generateStaticParams() {
    return Object.keys(roadmaps).map((career) => ({
      career,
    }));
}
