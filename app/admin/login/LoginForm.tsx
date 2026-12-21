"use client";

import { useActionState } from "react";
import { login } from "../actions";
import { SubmitButton } from "@/components/SubmitButton";

export function LoginForm() {
  const [state, action] = useActionState(login, { error: "" });

  return (
    <form className="form" action={action}>
      {state.error ? <p className="error">{state.error}</p> : null}
      <label>
        Password
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      <SubmitButton pendingLabel="Checking…">Enter the desk</SubmitButton>
    </form>
  );
}
