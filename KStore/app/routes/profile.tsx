import type { Route } from "./+types/profile";
import ProfilePage from "../Pages/ProfilePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Profile - KStore" },
    { name: "description", content: "Manage your profile and account settings at KStore" },
  ];
}

export default function Profile() {
  return <ProfilePage />;
}
