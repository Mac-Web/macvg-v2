import SignInBtn from "./signin-btn";
import NavUser from "../layout/nav-user";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function User() {
  const session = await getSession();
  const user = session
    ? await prisma.user.findUnique({
        where: { id: session?.user.id },
        include: { macvgProfile: true },
      })
    : null;

  if (!user) {
    return <SignInBtn />;
  } else {
    return <NavUser user={user} />;
  }
}

export default User;
