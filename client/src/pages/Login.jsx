import React from "react";
import Input from "../components/Input";
import { Link, Links } from "react-router-dom";
import Button from "../components/Button";


const Login = () => {

  const handleClick = () =>{

  }

  return (
    <main className="w-full h-screen flex justify-center  p-10">
      <form className="flex flex-col gap-5 w-2/6 shadow-md shadow-black/30 p-9 ">
        <h1 className="text-center text-blue text-3xl font-bold">Login Page</h1>

        <div className="flex flex-col gap-3">
          <label htmlFor="email">Email</label>
          <Input
           placeholder={"someone@email.com"}
           id={"email"}
           type={"email"} />
        </div>
        <div className="flex flex-col gap-3">
          <label htmlFor="password">Password</label>
          <Input
          placeholder={'*********'} 
          id={"password"}
          type={'password'}/>
        </div>
        <p>Don't have an account <Link className="text-blue underline" to='/signup'>create an account</Link></p>

       <Button buttonText={'Login'} />
      </form>
    </main>
  );
};

export default Login;
