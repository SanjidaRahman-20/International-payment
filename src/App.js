import { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import Payment from "./components/Payment";
import Transactions from "./components/Transactions";
import Employee from "./components/Employee";
import EmployeeLogin from "./components/EmployeeLogin";

function App() {
  const [page, setPage] = useState("register");

  const isEmployee = () => localStorage.getItem("role") === "employee";

  return (
    <div style={{ backgroundColor: "#f5f7fa", minHeight: "100vh" }}>

      {/* 🔵 NAVBAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#1e3a8a",
        padding: "15px 30px",
        color: "white"
      }}>
        <h2 style={{ margin: 0 }}>💳 International Payments</h2>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

          <button className="navBtn" onClick={() => setPage("register")}>
            Register
          </button>

          <button className="navBtn" onClick={() => setPage("login")}>
            Login
          </button>

          <button className="navBtn" onClick={() => setPage("payment")}>
            Payment
          </button>

          <button className="navBtn" onClick={() => setPage("transactions")}>
            Transactions
          </button>

          <button className="navBtn" onClick={() => setPage("employeeLogin")}>
            Employee Login
          </button>

          {/* 🔐 LOGOUT */}
          <button
            className="navBtn logout"
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("role");
              setPage("login");
            }}
          >
            Logout
          </button>

        </div>
      </div>

      {/* 🔽 PAGE ROUTING */}
      {page === "register" && <Register />}

      {page === "login" && <Login setPage={setPage} />}

      {page === "payment" && <Payment />}

      {page === "transactions" && <Transactions />}

      {/* 👨‍💼 EMPLOYEE LOGIN */}
      {page === "employeeLogin" && <EmployeeLogin setPage={setPage} />}

      {/* 🔐 EMPLOYEE DASHBOARD (PROTECTED) */}
      {page === "employee" && isEmployee() && <Employee />}

      {page === "employee" && !isEmployee() && (
        <p style={{ textAlign: "center", marginTop: "50px" }}>
          Access denied. Please login as employee.
        </p>
      )}

    </div>
  );
}

export default App;