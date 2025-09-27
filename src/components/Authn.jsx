
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";
import { useNavigate } from "react-router-dom";

const ADMIN_EMAIL = "anjalichouhan2277@gmail.com";

const Authn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submit = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);

      if (userCredential.user.email === ADMIN_EMAIL) {
        alert("Login successful! Redirecting to Gallery page.");
        navigate("/gallery");
      } else {
        alert("You are not admin!");
        await auth.signOut();
      }
    } catch (err) {
      console.error(err.code, err.message);
      alert("Login failed: " + err.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-purple-700">Admin Login</h2>
      
      <input
        type="email"
        value={email}
        placeholder="Enter admin email"
        onChange={(e) => setEmail(e.target.value)}
        className="mb-3 p-2 rounded border w-64"
      />
      
      <input
        type="password"
        value={password}
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
        className="mb-3 p-2 rounded border w-64"
      />
      
      <button
        onClick={submit}
        className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
      >
        Login
      </button>
    </div>
  );
};

export default Authn;