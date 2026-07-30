import { getStatusClass } from '../utils/formatters';

const StatusBadge = ({ status }) => (
  <span className={`badge ${getStatusClass(status)}`}>{status}</span>
);

export default StatusBadge;
