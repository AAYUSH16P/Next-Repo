import { Metadata } from "next";
import UserListClient from "./UserListClient";

export const metadata: Metadata = {
  title: "User List | Dreams EMR",
};

export default function UserListPage() {
  return <UserListClient />;
}
