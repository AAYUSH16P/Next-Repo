"use client";

import { useState } from "react";
import UserCard, { UserCardProps } from "./UserCard";
import Pagination from "./Pagination";

type User = UserCardProps & {
  id: number;
};

export default function UserList() {
  const [page, setPage] = useState(1);

  const users: User[] = [
    {
      id: 1,
      name: "Aayush Raj",
      email: "aayush01@gmail.com",
      role: "Admin",
      status: "Active",
      joinedOn: "Jan 2026",
    },
    {
      id: 2,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      role: "User",
      status: "Inactive",
      joinedOn: "Dec 2025",
    },
    {
      id: 3,
      name: "Neha Verma",
      email: "neha@gmail.com",
      role: "User",
      status: "Active",
      joinedOn: "Jan 2026",
    },
  ];

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">User List</h4>
        <button className="btn btn-success btn-sm">+ Add User</button>
      </div>

      <div className="row g-4">
        {users.map((user) => (
          <div key={user.id} className="col-12 col-md-6 col-lg-4">
            <UserCard {...user} />
          </div>
        ))}
      </div>

      <div className="mt-4 d-flex justify-content-center">
        <Pagination page={page} totalPages={5} onPageChange={setPage} />
      </div>
    </div>
  );
}
