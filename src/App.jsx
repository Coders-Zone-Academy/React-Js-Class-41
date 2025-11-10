import { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import Form from "./components/Form";
import Home from "./components/Home";
import RegisterForm from "./components/RegisterForm";

function App() {
  const [access, setAccess] = useState(() => {
    return localStorage.getItem("MY_KEY") === "true" || false;
  });
  const navigate = useNavigate();

  const login = () => {
    setAccess(true);
    navigate("/home");
  };

  const onExit = () => {
    setAccess(false);
    location.reload();
  };

  useEffect(() => {
    !access && navigate("/");
    localStorage.setItem("MY_KEY", access.toString());
  }, [access]);

  console.log("re-rendered");

  return (
    <div className="root">
      <Routes>
        <Route path="/" element={<Form login={login} />} />
        <Route path="/home" element={<Home onExit={onExit} />} />
        <Route path="/register" element={<RegisterForm />} />
      </Routes>
    </div>
  );
}

export default App;
