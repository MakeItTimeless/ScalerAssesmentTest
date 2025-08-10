import { AssessmentForm } from "@/components/AssessmentForm";

export default function Home() {
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
          Career Readiness Test
        </h2>
        <p className="mt-4 text-lg leading-8 text-muted-foreground">
          Discover your path in the tech world. Answer a few questions to get a personalized roadmap.
        </p>
      </div>
      <AssessmentForm />
    </div>
  );
}
