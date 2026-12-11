import { Badge } from "@/components/ui/badge";

const map: Record<string, string> = {
  Accepted: "bg-success/15 text-success border-success/30",
  Enrolled: "bg-primary/15 text-primary border-primary/30",
  Rejected: "bg-destructive/15 text-destructive border-destructive/30",
  Submitted: "bg-primary/15 text-primary border-primary/30",
  "Under Review": "bg-warning/20 text-warning-foreground border-warning/40",
  "Link Sent": "bg-success/15 text-success border-success/30",
  "Form Received": "bg-success/15 text-success border-success/30",
  "In Progress": "bg-success/15 text-success border-success/30",
  Active: "bg-success/15 text-success border-success/30",
  Completed: "bg-primary/15 text-primary border-primary/30",
  Pending: "bg-warning/20 text-warning-foreground border-warning/40",
  Withdrawn: "bg-muted text-muted-foreground border-border",
  "On Track": "bg-success/15 text-success border-success/30",
  "At Risk": "bg-destructive/15 text-destructive border-destructive/30",
  "Needs Follow-up": "bg-warning/20 text-warning-foreground border-warning/40",
  Upcoming: "bg-primary/15 text-primary border-primary/30",
  Remaining: "bg-primary/15 text-primary border-primary/30",
  Present: "bg-success/15 text-success border-success/30",
  Late: "bg-warning/20 text-warning-foreground border-warning/40",
  Absent: "bg-destructive/15 text-destructive border-destructive/30",
  Sent: "bg-success/15 text-success border-success/30",
  "Not Sent": "bg-warning/20 text-warning-foreground border-warning/40",
  Requested: "bg-primary/15 text-primary border-primary/30",
  "Not submitted": "bg-destructive/15 text-destructive border-destructive/30",
  "Internal Referral": "bg-primary/15 text-primary border-primary/30",
  "External Referral": "bg-secondary text-secondary-foreground border-border",
};

export function StatusBadge({ status }: { status: string }) {
  const cls = map[status] ?? "bg-muted text-muted-foreground border-border";
  return (
    <Badge variant="outline" className={cls}>
      {status}
    </Badge>
  );
}
