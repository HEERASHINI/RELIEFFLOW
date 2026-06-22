export function StatusBadge({ status }: { status: string }) {
  const classMap: Record<string, string> = {
    pending: 'badge-pending',
    approved: 'badge-approved',
    rejected: 'badge-rejected',
    collected: 'badge-collected',
    assigned: 'badge-pending',
    accepted: 'badge-approved',
    completed: 'badge-approved',
  };
  return (
    <span className={classMap[status] || 'badge-pending'}>
      {status}
    </span>
  );
}
