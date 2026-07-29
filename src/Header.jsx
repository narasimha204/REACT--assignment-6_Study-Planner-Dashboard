import { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "./UserContext";

export default function Header() {
  const { user, logout } = useContext(UserContext);
  return (
    <header className="header">
      <h1>Study Planner</h1>
      <nav>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>
        <span>Hi, {user.name}</span>
        <button onClick={logout}>Logout</button>
      </nav>
    </header>
  );
}