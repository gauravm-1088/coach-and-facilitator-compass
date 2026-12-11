import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/portal/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { participants, progressOverTime } from "@/lib/mock-data";
import { Progress } from "@/components/ui/progress";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/coach/progress")({
  component: ProgressPage,
});

function ProgressPage() {
  return (
    <>
      <PageHeader title="Coaching Progress" description="Per-participant progress and milestone tracking." />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base">Milestones completed per week</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progressOverTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="week" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="milestones" fill="var(--color-coach)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {participants.map((p) => (
          <Card key={p.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">{p.program}</div>
                </div>
                <span className="text-xs text-muted-foreground">{p.lastContact}</span>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Program completion</span>
                  <span className="font-medium tabular-nums">{p.progress}%</span>
                </div>
                <Progress value={p.progress} className="h-1.5" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-md bg-muted py-2">
                  <div className="text-muted-foreground">Sessions</div>
                  <div className="font-semibold mt-0.5">{Math.round(p.progress / 12)}/8</div>
                </div>
                <div className="rounded-md bg-muted py-2">
                  <div className="text-muted-foreground">Outcomes</div>
                  <div className="font-semibold mt-0.5">{Math.round(p.progress / 20)}</div>
                </div>
                <div className="rounded-md bg-muted py-2">
                  <div className="text-muted-foreground">Score</div>
                  <div className="font-semibold mt-0.5">{(p.progress / 12).toFixed(1)}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
