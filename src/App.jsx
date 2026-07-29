import { useState, useContext, useReducer, useEffect, useMemo, useCallback } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { UserContext } from "./UserContext";
import Header from "./Header";
import Footer from "./Footer";
import Login from "./Login";
import Dashboard from "./Dashboard";
import Profile from "./components/Profile";
import "./App.css";

// useReducer: manage subjects
function subjectReducer(state, action) {
  switch (action.type) {
    case "LOAD": return action.payload || [];
    case "ADD": return [...state, { id: Date.now(), name: action.name, completed: false }];
    case "DELETE": return state.filter(s => s.id!== action.id);
    case "TOGGLE": return state.map(s => s.id === action.id? {...s, completed:!s.completed} : s);
    default: return state;
  }
}

export default function App() {
  // useState: login + navigation
  const [user, setUser] = useState(null);
  const [subjects, dispatch] = useReducer(subjectReducer, []);

  // useEffect: load + save subjects
  useEffect(() => {
    const saved = localStorage.getItem("subjects_" + user?.email);
    if (saved) dispatch({ type: "LOAD", payload: JSON.parse(saved) });
  }, [user]);

  useEffect(() => {
    if (user) localStorage.setItem("subjects_" + user.email, JSON.stringify(subjects));
  }, [subjects, user]);

  // useCallback: memoized actions
  const addSubject = useCallback(name => dispatch({ type: "ADD", name }), []);
  const deleteSubject = useCallback(id => dispatch({ type: "DELETE", id }), []);
  const toggleSubject = useCallback(id => dispatch({ type: "TOGGLE", id }), []);
  const login = useCallback(u => setUser(u), []);
  const logout = useCallback(() => { setUser(null); }, []);

  // useMemo: stats
  const stats = useMemo(() => {
    const total = subjects.length;
    const completed = subjects.filter(s => s.completed).length;
    return { total, completed, pending: total - completed };
  }, [subjects]);

  return (
    <UserContext.Provider value={{ user, logout }}>
      <BrowserRouter>
        <div className="app">
          {user && <Header />}
          <Routes>
            <Route path="/login" element={!user? <Login onLogin={login} /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user? <Dashboard subjects={subjects} stats={stats} addSubject={addSubject} deleteSubject={deleteSubject} toggleSubject={toggleSubject} /> : <Navigate to="/login" />} />
            <Route path="/profile" element={user? <Profile /> : <Navigate to="/login" />} />
            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </UserContext.Provider>
  );
}