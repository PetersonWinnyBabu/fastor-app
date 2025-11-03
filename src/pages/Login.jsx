import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

const Login = () => {
  const navigate = useNavigate();

  const [phoneNumber, setphoneNumber] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmitPhone = (e) => {
    e.preventDefault();
    if (phoneNumber.length === 10) {
      navigate("/otp", { replace: true });
    } else {
      setErrorMsg("Please Check Phone Number");
    }
  };

  return (
    <>
      <Header />
      <div className="flex flex-col items-center justify-center p-5 h-screen w-screen bg-blue-200">
        <h1 className="text-xl mb-10">LOGIN PAGE</h1>
        <form
          onSubmit={handleSubmitPhone}
          className="flex flex-col p-5 items-center gap-3 h-300px w-300px shadow-sm bg-teal-200 rounded-3xl"
        >
          <h2 className="text-center font-bold">Login via Phone Number</h2>
          <input
            type="text"
            className="w-full p-5 cursor-pointer outline-0"
            placeholder="Enter your PhoneNumber"
            onChange={(e) => {
              setphoneNumber(e.target.value);
            }}
            value={phoneNumber}
          />
          <button
            type="submit"
            className="pl-5 pr-5 pt-2 pb-2 bg-blue-500 rounded-xl cursor-pointer outline-0"
          >
            Login
          </button>
          {errorMsg && <p className="text-red-600 text-xs">{errorMsg}</p>}
        </form>
      </div>
    </>
  );
};

export default Login;
