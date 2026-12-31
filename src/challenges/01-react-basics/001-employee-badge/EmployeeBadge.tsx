type EmployeeBadgeProps = {
  name: string;
  role: string;
  isOnline: boolean;
};

function EmployeeBadge({ name, role, isOnline }: EmployeeBadgeProps) {
  return (
    <div>
      <p>Name: {name}</p>
      <p>Role: {role}</p>
      <p>Status: {isOnline ? "Online" : "Offline"}</p>
    </div>
  );
}

export default EmployeeBadge;
