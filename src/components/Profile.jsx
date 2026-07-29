import { useContext } from "react";
import { UserContext } from "../UserContext";

export default function Profile() {
  const { user } = useContext(UserContext);
  return (
    <section className="section center">
      <div className="card">
        <h2>Profile</h2>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>
    </section>
  );
}