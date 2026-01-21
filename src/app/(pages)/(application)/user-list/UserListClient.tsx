"use client";

import dynamic from "next/dynamic";

const UserList = dynamic(
  () => import("@/components/application/userList"),
  { ssr: false }
);

export default function UserListClient() {
  return <UserList />;
}
