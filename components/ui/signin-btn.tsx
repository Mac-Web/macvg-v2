"use client";

import Button from "./button";

function SignInBtn() {
  function handleSignin() {
    if (typeof window !== "undefined") {
      window.open(
        process.env.NEXT_PUBLIC_AUTH_URL + "/?redirect=macvg",
        "_self",
      );
    }
  }
  return <Button text="Sign in" click={handleSignin} primary />;
}

export default SignInBtn;
