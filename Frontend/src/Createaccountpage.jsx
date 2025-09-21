import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { registerUser, getProfile } from "./services/api"; 
import Card from "./library/components/Card/Card";
import Button from "./library/components/Button";
import Input from "./library/components/Input/Input";
import InputForm from "./library/components/Input/InputForm";
import InputLabel from "./library/components/Input/InputLabel";
import Stack from "./library/layouts/Stack";

const sanitizeInput = (str, maxLength = 50) => {
  if (!str) return "";
  return str.replace(/<[^>]*>?/gm, "").slice(0, maxLength);
};
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidPassword = (password) => password.length >= 6 && password.length <= 20;



function Createaccountpage() {
  const restricted = (
  <svg
    width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="9" cy="9" r="8" stroke="white"/>
    <path d="M3.3999 3.39999L14.5999 14.6" stroke="white"/>
  </svg>
  );
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async () => {
    const sanitizedName = sanitizeInput(name, 30);
    const sanitizedEmail = sanitizeInput(email, 50);
    const sanitizedPassword = sanitizeInput(password, 20);

    if (!sanitizedName || !sanitizedEmail || !sanitizedPassword) {
      setMessage("Please fill out all fields");
      return;
    }

    if (!isValidEmail(sanitizedEmail)) {
      setMessage("Invalid email format");
      return;
    }

    if (!isValidPassword(sanitizedPassword)) {
      setMessage("Password must be 6-20 characters");
      return;
    }

    try {
      await registerUser({ name: sanitizedName, email: sanitizedEmail, password: sanitizedPassword });
      await getProfile();
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setMessage(err.response?.data?.message || "Registration failed");
    }
  };


  return (
    <div className="bg-black w-full lg:h-full h-full ">
      <div className="bg-black text-white w-full flex flex-row items-center justify-between px-5 h-12">
        <div className='flex flex-row items-center gap-2'>
          <Link to={'/'}>
            <h3 className='text-white text-base font-normal tracking-wider'>Logo</h3>
          </Link>
          <p className='text-white/60 text-xs font-normal tracking-wider'>/ Subtitle</p>
        </div>
      </div>
      <div className="w-full flex items-center justify-center py-12">
      <Card className="bg-black w-full px-4 lg:w-fit h-fit text-white">
        <Stack className="gap-8">
          <div>
            <h3 className="text-lg">Your favourite software</h3>
            <p className="text-white/60">Login to your account</p>
          </div>

          <div className="flex flex-col gap-2">
              <button
                onClick={() => (window.location.href = "http://localhost:3000/auth/google")}
                className="px-4 h-10 text-sm font-thin tracking-wider border border-white/20 text-white rounded"
              >
                Login with Google
              </button>
              <button
                onClick={() => (window.location.href = "http://localhost:3000/auth/linkedin")}
                className="px-4 h-10 text-sm font-thin tracking-wider border border-white/20 text-white rounded"
              >
                Login with LinkedIn
              </button>
              <button
                onClick={() => (window.location.href = "http://localhost:3000/auth/github")}
                className="px-4 h-10 text-sm font-thin tracking-wider border border-white/20 text-white rounded"
              >
                Login with GitHub
              </button>
              <button
                onClick={() => (window.location.href = "http://localhost:3000/auth/instagram")}
                className="px-4 h-10 text-sm font-thin tracking-wider border border-white/20 text-white rounded"
              >
                Login with Instagram
              </button>
          </div>

          <div>
            <p className="text-sm text-white">New user create an account</p>
          </div>

            <div className="flex flex-col gap-4">
              <Input className="flex flex-col gap-2">
                <InputLabel className="text-sm font-thin tracking-widest">Name</InputLabel>
                <InputForm
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  maxLength={30}
                  onChange={(e) => setName(sanitizeInput(e.target.value, 30))}
                  className="text-white bg-black lg:w-72 h-10 font-thin tracking-widest text-sm border border-white/10 placeholder:text-white placeholder:text-sm focus:outline-none focus:ring-none focus:border-white/30"
                />
              </Input>

              <Input className="flex flex-col gap-2">
                <InputLabel className="text-sm font-thin tracking-widest">Email</InputLabel>
                <InputForm
                  type="email"
                  placeholder="user@example.com"
                  value={email}
                  maxLength={50}
                  onChange={(e) => setEmail(sanitizeInput(e.target.value, 50))}
                  className="text-white bg-black lg:w-72 h-10 font-thin tracking-widest text-sm border border-white/10 placeholder:text-white placeholder:text-sm focus:outline-none focus:ring-none focus:border-white/30"
                />
              </Input>

              <Input className="flex flex-col gap-2">
                <InputLabel className="text-sm font-thin tracking-widest">Password</InputLabel>
                <InputForm
                  type="password"
                  placeholder="*******"
                  value={password}
                  maxLength={20}
                  onChange={(e) => setPassword(sanitizeInput(e.target.value, 20))}
                  className="text-white bg-black lg:w-72 h-10 font-thin tracking-widest text-sm border border-white/10 placeholder:text-white placeholder:text-sm focus:outline-none focus:ring-none focus:border-white/30"
                />
              </Input>

              <Button
                className="bg-surface rounded h-10 hover:bg-elevation focus:bg-surface"
                onClick={handleRegister}
              >
                Create account
              </Button>
            </div>
          {message && <div className="flex flex-row gap-2 text-sm text-white"><p>{restricted}</p><p>{message}</p></div>}
          <div className="flex flex-row gap-3 text-sm text-white">
            <p>Already have an account?</p>
            <Link to={'/login'}>
              <p className="hover:underline underline-offset-4">Login</p>
            </Link>
          </div>
          <p className="text-sm text-white">I agree to the terms of usage and privacy policy</p>
        </Stack>
      </Card>
      </div>
    </div>
  );
}

export default Createaccountpage;
