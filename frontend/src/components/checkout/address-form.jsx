"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Pencil } from "lucide-react";
import { Field, FieldDescription, FieldLabel, FieldSet } from "../ui/field";
import { Input } from "../ui/input";
import { useState } from "react";
import {
  useAddAddress,
  useGetAddress,
  useUpdateAddress,
} from "@/hooks/useAddress";

export function AddressForm() {
  // GET FORM DATA
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pincode, setPincode] = useState(null);

  // HANDLE DIALOG

  const [open, setOpen] = useState(null);

  // ADD ADDRESS HOOK

  const { mutate: addAddressMutate, isPending } = useAddAddress();

  // CHECK SAVED ADDRESS

  const { data: address, isAddressPending } = useGetAddress();

  // UPDATE ADDRESS HOOK

  const { mutate: updateAddressMutate, isUpdateAddressPending } =
    useUpdateAddress();

  // HANDLE ADDRESS FORM

  const handleAddressForm = () => {
    if (!address) {
      addAddressMutate(
        { fullname, phone, addressLine, city, state, pincode },
        {
          onSuccess: () => {
            console.log("Address saved.");
            setOpen(false)
          },
        },
      );
    } else {
      updateAddressMutate(
        {
          fullname,
          phone,
          addressLine,
          city,
          state,
          pincode,
        },
        {
          onSuccess: () => {
            console.log("Address updated.");
             setOpen(false)
          },
        },
      );
    }
  };

  return (
    <Dialog open={open}>
      <DialogTrigger
        render={
          <Button variant="outline" className={"border-none"}>
            <Pencil></Pencil>
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Address Form</DialogTitle>
        </DialogHeader>
        <div className="-mx-4 no-scrollbar  overflow-y-auto p-5   ">
          <div className="w-full max-w-100  ">
            <FieldSet className="w-full  text-[12px] sm:text-[14px]">
              <FieldDescription>
                We need your address to deliver your order.
              </FieldDescription>
              <FieldSet className="w-full text-[12px] sm:text-[14px]">
                <Field>
                  <FieldLabel
                    className="text-[12px] sm:text-[14px]"
                    htmlFor="fullname">
                    Full Name
                  </FieldLabel>
                  <Input
                    className="text-[12px] sm:text-[14px]"
                    id="fullname"
                    type="text"
                    placeholder="John"
                    onChange={(e) => setFullname(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel
                    className="text-[12px] sm:text-[14px]"
                    htmlFor="phone">
                    Phone
                  </FieldLabel>
                  <Input
                    className="text-[12px] sm:text-[14px]"
                    id="phone"
                    type="text"
                    placeholder="+91 1234567890"
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel
                    className="text-[12px] sm:text-[14px]"
                    htmlFor="addressLine">
                    Address Line
                  </FieldLabel>
                  <Input
                    className="text-[12px] sm:text-[14px]"
                    id="addressLine"
                    type="text"
                    placeholder="123 Main St"
                    onChange={(e) => setAddressLine(e.target.value)}
                  />
                </Field>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 w-full ">
                  <Field className="">
                    <FieldLabel
                      className="text-[12px] sm:text-[14px]"
                      htmlFor="city">
                      City
                    </FieldLabel>
                    <Input
                      className="text-[12px] sm:text-[14px]"
                      id="city"
                      type="text"
                      placeholder=""
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </Field>
                  <Field className="">
                    <FieldLabel
                      className="text-[12px] sm:text-[14px]"
                      htmlFor="state">
                      State
                    </FieldLabel>
                    <Input
                      className="text-[12px] sm:text-[14px]"
                      id="state"
                      type="text"
                      placeholder=""
                      onChange={(e) => setState(e.target.value)}
                    />
                  </Field>
                  <Field className="">
                    <FieldLabel
                      className="text-[12px] sm:text-[14px]"
                      htmlFor="zip">
                      Postal Code
                    </FieldLabel>
                    <Input
                      className="text-[12px] sm:text-[14px]"
                      id="zip"
                      type="text"
                      placeholder=""
                      onChange={(e) => setPincode(e.target.value)}
                    />
                  </Field>
                </div>
              </FieldSet>
            </FieldSet>
          </div>
          <Button
            onClick={handleAddressForm}
            className={` ${isPending || isUpdateAddressPending ? "bg-orange-500 text-white" : "bg-primary text-foreground"}  mt-5 w-full`}>
            {isPending || isUpdateAddressPending
              ? "Processing.."
              : `Save Address`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
