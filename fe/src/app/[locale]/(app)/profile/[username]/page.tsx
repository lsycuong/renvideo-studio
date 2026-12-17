import Header from "@/components/layout/dashboard/header";
import ProfileContainer from "./components/profileContainer";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const resolvedParams = await params;
  const username = resolvedParams.username;

  return (
    <>
      <Header />
      <ProfileContainer username={username} />
    </>
  );
}
