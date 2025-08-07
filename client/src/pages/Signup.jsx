import React from "react";
import Input from "../components/Input";
import { Link } from "react-router-dom";
import Button from "../components/Button";

const Signup = () => {
  return (
    <main className="w-full h-screen flex justify-center">
      <form className="flex flex-col gap-5 w-2/6 shadow-md shadow-black/30 p-7 m-10">
        <h1 className="text-center text-blue text-3xl font-bold">Create Your Account</h1>

        <div className="flex flex-col gap-1">
          <label htmlFor="firstName">First Name</label>
          <Input
           placeholder={"First Name"}
           id={"firstName"}
           type={"text"} />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="lastName">Last Name</label>
          <Input
           placeholder={"Last Name"}
           id={"lastName"}
           type={"text"} />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="password">Password</label>
          <Input
          placeholder={'*********'} 
          id={"password"}
          type={'password'}/>
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="conformPassword">Conform Password</label>
          <Input
          placeholder={'*********'} 
          id={"conformPassword"}
          type={'password'}/>
        </div>
        <p>Already have an account <Link to='/' className="text-blue underline">Signin</Link></p>

        <Button buttonText={'Signup'} />
      </form>
    </main>
  );
};

export default Signup;
