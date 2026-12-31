type Employee = {
  id: number;
  name: string;
  role: string;
  isOnline: boolean;
};

function TeamDirectory({ id, name, role, isOnline }: Employee) {
  return (
    <div>
      <span> {id} --------</span>
      <p>Name: {name}</p>
      <p>Role: {role}</p>
      <p>Status: {isOnline ? "Online" : "Offline"}</p>
    </div>
  );
}

export default TeamDirectory;
