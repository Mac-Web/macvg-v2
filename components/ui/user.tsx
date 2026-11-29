import SignInBtn from "./signin-btn";
import NavUser from "../layout/nav-user";
import { getSession } from "@/lib/auth";

async function User() {
  const session = await getSession();

  if (!session) {
    return <SignInBtn />;
  } else {
    return <NavUser user={session.user} />;
  }
}

export default User;
