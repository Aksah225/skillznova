export default function DashboardSidebar() {
  const menu = ['Overview', 'Courses', 'Internships', 'Profile', 'Settings'];

  return (
    <div className="w-64 bg-white shadow-md p-6">
      <h2 className="text-xl font-bold mb-6">Dashboard</h2>
      <ul>
        {menu.map((item, idx) => (
          <li key={idx} className="mb-3 hover:text-blue-500 cursor-pointer">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}