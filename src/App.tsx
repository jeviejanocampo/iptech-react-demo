import { useEffect, useState } from "react";
import { supabase } from "./connection/supabase-client";

type User = {
  id: number;
  full_name: string;
};

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<"active" | "failed">("failed");

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase
        .from("users")
        .select("id, full_name");

      if (error) {
        console.log("❌ Supabase connection failed:", error.message);
        setStatus("failed");
      } else {
        console.log("✅ Supabase connected successfully");
        setUsers(data || []);
        setStatus("active");
      }
    };

    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      {/* Connection Status */}
      <h2
        style={{
          color: status === "active" ? "green" : "red",
          marginBottom: "10px",
        }}
      >
        Status: {status === "active" ? "ACTIVE" : "FAILED"}
      </h2>

      {/* Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          border: "1px solid #ccc",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid #ccc", padding: "10px" }}>
              Full Name
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ border: "1px solid #ccc", padding: "10px" }}>
                {user.full_name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;