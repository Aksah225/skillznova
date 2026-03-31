interface DashboardHeaderProps {
  userName: string;
}

export default function DashboardHeader({ userName }: DashboardHeaderProps) {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold">Welcome, {userName} 👋</h1>
      <p className="text-gray-600">Here’s your dashboard overview</p>
    </div>
  );
}