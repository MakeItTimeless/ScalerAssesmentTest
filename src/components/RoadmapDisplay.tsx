import type { Roadmap } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, BookOpen, Clock, Users, Tag } from "lucide-react";

interface RoadmapDisplayProps {
  roadmap: Roadmap;
}

const InfoCard = ({ icon, title, children }: { icon: React.ReactNode, title: string, children: React.ReactNode }) => (
    <div className="flex items-start gap-4 p-4 rounded-lg transition-colors hover:bg-secondary/50">
        <div className="flex-shrink-0 text-accent mt-1">{icon}</div>
        <div>
            <h3 className="font-semibold text-lg text-foreground">{title}</h3>
            <div className="text-muted-foreground">{children}</div>
        </div>
    </div>
)

export function RoadmapDisplay({ roadmap }: RoadmapDisplayProps) {
  return (
    <div className="space-y-12">
        <div className="text-center">
            <h2 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl font-headline">
                {roadmap.title}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Your personalized guide to becoming a {roadmap.title.replace('Roadmap', '').trim()} professional.
            </p>
        </div>
        
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="text-3xl">Your Learning Journey</CardTitle>
                <CardDescription>Follow these steps to achieve your career goals.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
                    <InfoCard icon={<CheckCircle2 className="h-6 w-6" />} title="Skill Level">
                        <p>{roadmap.skillLevel}</p>
                    </InfoCard>

                     <InfoCard icon={<Clock className="h-6 w-6" />} title="Timeline & Pace">
                        <p>{roadmap.timeline} at a suggested pace of {roadmap.pace}.</p>
                    </InfoCard>

                    <InfoCard icon={<Tag className="h-6 w-6" />} title="Pricing">
                        <p>${roadmap.pricing.monthly}/month or ${roadmap.pricing.annually}/year. Full transparency, no hidden fees.</p>
                    </InfoCard>
                </div>

                <div className="space-y-4 rounded-lg bg-secondary/30 p-6">
                    <h3 className="font-semibold text-xl text-foreground">Recommended Track</h3>
                    <ul className="mt-4 space-y-3">
                        {roadmap.track.map((item, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                                  {index + 1}
                                </span>
                                <span className="text-foreground">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-4">
                     <InfoCard icon={<Users className="h-6 w-6" />} title="Peer Learning">
                        <p className="max-w-prose">{roadmap.peerLearning}</p>
                    </InfoCard>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/50 px-6 py-4 text-center flex-col items-center justify-center gap-2">
                 <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    Book a Consultation
                </Button>
                <p className="text-sm text-muted-foreground mt-1">Ready to take the next step? Let's talk.</p>
            </CardFooter>
        </Card>

    </div>
  );
}
