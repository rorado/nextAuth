"use client";
import { signout_action } from "@/server/auth_action";
import ToggleTwoStep from "./_components/ToggleTwoStep";
import { useSession } from "next-auth/react";

const Page = () => {
  const { data: session, status } = useSession();

  if (status == "loading") {
    <div className="flex flex-col items-center justify-center min-h-screen py-2 text-amber-50 ">
      <p className="text-3xl">Loading... </p>
    </div>;
  }

  console.log(session);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 text-amber-50 ">
      Hello <h1 className="text-3xl">{session?.user?.name}</h1>
      <br />
      {session?.user?.id && (
        <ToggleTwoStep
          userId={session.user.id}
          isTwoStepEnable={session.user.isTwoStepEnable}
        />
      )}
      <form action={signout_action} className="mt-2">
        <button
          type="submit"
          className="rounded-3xl text-4xl cursor-pointer bg-blue-600 px-4 py-2 hover:bg-blue-700 transition"
        >
          Sign out
        </button>
      </form>
    </div>
  );
};

export default Page;
