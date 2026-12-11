import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { programs } from "@/lib/mock-data";
import { BookOpen } from "lucide-react";

export const Route = createFileRoute("/coach/programs")({
  component: ProgramsPage,
});

function ProgramsPage() {
  return (
    <>
      <PageHeader title="Programs" description="Cohorts and programs assigned to you." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {programs.map((p) => (
          <Card key={p.id} className="overflow-hidden">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <BookOpen className="h-3.5 w-3.5" /> {p.id} · {p.cohort}
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-coach/15 text-coach">{p.enrolled} enrolled</span>
              </div>
              <h3 className="font-semibold text-lg mt-2">{p.name}</h3>
              <p className="text-xs text-muted-foreground mt-1">
                {p.start} → {p.end}
              </p>
              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Completion</span>
                  <span className="font-medium tabular-nums">{p.completion}%</span>
                </div>
                <Progress value={p.completion} className="h-1.5" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 pt-4 border-t border-border text-sm">
                <div>
                  <div className="text-xs text-muted-foreground">Completed</div>
                  <div className="font-semibold tabular-nums">{p.completed}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">In progress</div>
                  <div className="font-semibold tabular-nums">{p.enrolled - p.completed}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
