"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAccountDelete } from "@/hooks/useAccountAction";
import { useState } from "react";
import { toast } from "../ui/toast";
import { useRouter } from "next/navigation";

export default function AccountDeleteButton() {
  const router = useRouter();
  const [open, setOpen] = useState(null);
  const [password, setPassword] = useState(null);



  // DELETE ACCOUNT HOOK
  const { mutate: accountDeleteMutate, isPending } = useAccountDelete();

  //   HANDLE ACCOUNT DELETION

  const handleAccountDeletion = () => {
    accountDeleteMutate(
      { password },
      {
        onSuccess: () => {
          toast.add({
            title: "Account deleted successfully.",
            type: "success",
          });

          setOpen(false);

          router.push("/");
        },
        onError: (error) => {
          toast.add({
            title: error?.response?.data?.message|| "Account deletion failed.",
            type:  "error",
          });
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form>
        <DialogTrigger
          render={
            <Button variant="destructive" className={"rounded-[10px] mt-2"}>
              Delete
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Account Deletion</DialogTitle>
            <DialogDescription>
              You need to enter your account password before deletion.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="password">Password</Label>
              <Input
                onChange={(e) => setPassword(e.target.value)}
                id="password"
                name="password"
              />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button
              onClick={handleAccountDeletion}
              variant="destructive"
              type="submit">
              Proceed
            </Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
