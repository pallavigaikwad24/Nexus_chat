import Dashboard from "@/component/Dashboard";
import ProtectedRouting from "@/component/ProtectedRouting";

function ChatDashboard() {
  return (
    <ProtectedRouting>
      <Dashboard />
    </ProtectedRouting>
  );
}

export default ChatDashboard;
