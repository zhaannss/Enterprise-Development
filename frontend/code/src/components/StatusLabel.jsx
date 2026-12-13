export default function StatusLabel({ status }) {
  return <span className={`status status-${status.toLowerCase()}`}>{status}</span>;
}
