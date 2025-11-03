"use client";

import { useState } from "react";
import PageTitle from "@/app/components/PageTitle";

export default function Login() {
  const [message] = useState<string>("Please enter your credentials");

  return (
    <main>
      <PageTitle title="Login" />
      <h1>Login</h1>
      <form>
        <p>{message}</p>
        <fieldset>
          <label>Username:</label>
          <input name="username" />
        </fieldset>
        <fieldset>
          <label>Password:</label>
          <input type="password" name="password" />
        </fieldset>
        <button className="btn" type="submit">Login</button>
      </form>
    </main>
  );
}


