"use client";
import { AdminUsersTable } from "@/components/table/user-table";
import { toast } from "@/components/ui/toast";
import { useAllUser } from "@/hooks/useAllUser";
import { useDeleteUser, useUpdateUserRole } from "@/hooks/useUserAction";

export default function AdminUsers() {
  // GET ALL PRODUCT
  const { data, isPending } = useAllUser();

  console.log(data);

  //  HANDLE DELETE USER

  const { mutate: deleteUserMutate } = useDeleteUser();

  const handleDeleteUser = (userId) => {
    deleteUserMutate(userId, {
      onSuccess: () => {
        toast.add({
          title: "User deleted successfully.",
          type: "success",
        });
      },
      onError: () => {
        toast.add({
          title: "User not deleted.",
          type: "error",
        });
      },
    });
  };
  //  HANDLE UPDATE USER ROLE

  const { mutate: updateUserRoleMutate } = useUpdateUserRole();

  const handleUpdateUserRole = (userId) => {
    updateUserRoleMutate(userId, {
      onSuccess: () => {
        toast.add({
          title: "User role updated successfully.",
          type: "success",
        });
      },
      onError: () => {
        toast.add({
          title: "User role not updated.",
          type: "error",
        });
      },
    });
  };
  return (
    <div className="p-2.5 bg-white">
      <span className="block font-bold text-[1.3rem] sm:text-2xl mb-5 text-secondary-foreground">Manage Users</span>
      <AdminUsersTable
        data={data}
        handleDeleteUser={handleDeleteUser}
        handleUpdateUserRole={handleUpdateUserRole}></AdminUsersTable>
    </div>
  );
}
