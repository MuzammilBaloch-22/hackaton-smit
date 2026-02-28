interface StatusBadgeProps {
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled" | "Active" | "On Leave" | string;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const classMap: Record<string, string> = {
    Pending: "status-pending",
    Confirmed: "status-confirmed",
    Completed: "status-completed",
    Cancelled: "status-cancelled",
    Active: "status-completed",
    "On Leave": "status-pending",
  };
  return <span className={classMap[status] || "status-confirmed"}>{status}</span>;
};

export default StatusBadge;
