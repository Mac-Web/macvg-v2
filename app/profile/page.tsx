import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

async function Page() {
  const session = await getSession();
  if (!session) {
    redirect(`${process.env.NEXT_PUBLIC_AUTH_URL}/?redirect=macvg`);
  } else {
    redirect("/profile/me");
  }
}

export default Page;
