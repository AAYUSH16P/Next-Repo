"use client";

export type UserCardProps = {
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive";
  joinedOn: string;
};

export default function UserCard({
  name,
  email,
  role,
  status,
  joinedOn,
}: UserCardProps) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="card-title mb-0">{name}</h5>
          <span
            className={`badge ${
              status === "Active" ? "bg-success" : "bg-danger"
            }`}
          >
            {status}
          </span>
        </div>

        <p className="mb-1">
          <strong>Email:</strong> {email}
        </p>
        <p className="mb-1">
          <strong>Role:</strong> {role}
        </p>
        <p className="mb-3">
          <strong>Joined:</strong> {joinedOn}
        </p>

        <div className="d-flex gap-2">
          <button className="btn btn-primary btn-sm w-100">View</button>
          <button className="btn btn-outline-secondary btn-sm w-100">
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
