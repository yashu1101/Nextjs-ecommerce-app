"use client";
import { useGetAddress } from "@/hooks/useAddress";
import { useCart } from "@/hooks/useCart";
import { useSingleProduct } from "@/hooks/useProduct";
import { Banknote, CreditCard, IndianRupee, Phone, User } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";
import { Button } from "../ui/button";
import LoadingScreen from "../loader/loading-screen";
import { ReviewCartItem } from "./review-cart-item";
import { AddressForm } from "./address-form";
import { useCreateCartOrder, useCreateOrder } from "@/hooks/useOrderAction";
import { CurrencyFormatter } from "@/lib/currency-formator";
import { toast } from "../ui/toast";

export default function OrderSummary() {
  const { productId } = useParams();
  const router = useRouter();

  //   FETCH SINGLE PRODUCT BY PRODUCT ID
  const { data: product, isPending } = useSingleProduct(productId);

  //   FETCH CART ITEM

  const { data: cartItem, isPending: isCartItemPending } = useCart();

  // FETCH ADDRESS

  const { data: address } = useGetAddress();

  // console.log("address", address);
  // GET SELECTED PAYMENT METHOD

  const [paymentMethod, setPaymentMethod] = useState("");

  // CREATE SINGLE ORDER HOOK
  const { mutate: createOrderMutate, isCreateOrderPending } = useCreateOrder();
  // CREATE CART ORDER HOOK
  const { mutate: createCartOrderMutate, isCreateCartOrderPending } =
    useCreateCartOrder();

  const items = productId ? [product] : cartItem;

  // CALCULATE TOTAL PRICE FOR CART ITEMS

  const totalPrice = productId
    ? items[0]?.price
    : items?.reduce(
        (total, item) => total + item?.quantity * item?.product?.price,
        0,
      );

  // CALCULATE TOTAL CART ITEMS

  const totalItem = items?.length;

  // LOADING SCREEN

  if ((productId && isPending) || (!productId && isCartItemPending)) {
    return <LoadingScreen />;
  }

  // HANDLE ORDER
  const handleCreateOrder = () => {
    if (productId) {
      createOrderMutate(
        { productId, paymentMethod },
        {
          onSuccess: () => {
            toast.add({
              type: "success",
              title: "Order placed successfully.",
            });
            router.push("/orders");
          },
          onError: () => {
            toast.add({
              type: "error",
              title: "Order placement failed.",
            });
          },
        },
      );
    } else {
      createCartOrderMutate(
        { paymentMethod },
        {
          onSuccess: () => {
            toast.add({
              type: "success",
              title: "Order placed successfully.",
            });
            router.push("/orders");
          },
          onError: () => {
            toast.add({
              type: "error",
              title: "Order placement failed.",
            });
          },
        },
      );
    }
  };

  return (
    <div className=" flex flex-col gap-5 w-full  sm:p-5 p-2.5 rounded-[10px]  text-[12px] sm:text-[14px]">
      <span className="text-center text-[1.3rem] sm:text-2xl font-semibold">
        Checkout
      </span>

      {/* ADDRESS  */}

      <div className="flex flex-col gap-1.5">
        <span className="font-semibold ml-1.5">Delivery Detail</span>
        {
          <div className="flex  bg-white border border-muted/20 rounded-[10px]  p-2.5 justify-between">
           { !address ? <span className="font-medium text-[14px]" >Address is empty. </span> :
            <div className="flex flex-col ">
              <div className="flex flex-col items-start ">
                <span className="flex gap-0.5 items-center font-medium ">
                  {" "}
                  <User className=" " fill="black" size={13}></User>{" "}
                  {address?.fullname}
                </span>
                <span className="flex gap-0.5 items-center pl-0.5 ">
                  {" "}
                  <Phone className="" fill="black" size={11}></Phone>{" "}
                  {address?.phone}
                </span>
              </div>
              <p className="text-muted m-1 ">{`${address?.addressLine}, ${address?.city}, ${address?.state}, ${address?.pincode}`}</p>
            </div>}
            <AddressForm></AddressForm>
          </div>
        }
      </div>
      {/* ORDER SUMMARY  */}

      <div className="flex flex-col gap-1.5">
        <span className="font-semibold ml-1.5">Pricing</span>
        {productId ? (
          <div className="flex flex-col   gap-2.5 ">
            <div className="flex flex-col flex-1  bg-white border border-muted/20  py-1.5 px-3.5 rounded-[10px]">
              <div className="flex w-full gap-5 items-center">
                <Image
                  width={500}
                  height={500}
                  src={items[0]?.thumbnail}
                  alt={items[0]?._id || "item-image"}
                  className="w-12.5 h-12.5 bg-white"
                />
                <div className="flex flex-col">
                  <span>{items[0]?.title}</span>
                  <span className="font-semibold tabular-nums">
                    <span className="font-normal">Price:</span>
                    {CurrencyFormatter(items[0]?.price)}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col flex-1  bg-white border border-muted/20  py-1.5 px-3.5 rounded-[10px]">
              <span>Total Price</span>
              <span className="font-semibold text-2xl tabular-nums ">
                {CurrencyFormatter(totalPrice || 0)}
              </span>
            </div>
          </div>
        ) : (
          <div className="flex   gap-2.5 ">
            <div className="flex justify-between items-center flex-1  bg-white border border-muted/20  py-1.5 px-3.5 rounded-[10px]">
              <div className="flex flex-col">
                <span>Total Item</span>
                <span className="font-semibold text-2xl ">
                  {totalItem || 0}
                </span>
              </div>
              <ReviewCartItem cartItem={items}></ReviewCartItem>
            </div>
            <div className="flex flex-col flex-1  bg-white border border-muted/20  py-1.5 px-3.5 rounded-[10px]">
              <span>Total Price</span>
              <span className="font-semibold text-2xl tabular-nums ">
                {CurrencyFormatter(totalPrice || 0)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* PAYMENT METHOD   */}
      <div className=" py-5">
        <span className="ml-1.5 w-full font-semibold">Select Payment </span>
        <div className="w-full p-5  bg-white border border-muted/20 rounded-[10px]">
          <RadioGroup
            defaultValue="plus"
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full text-[12px] sm:text-[14px]">
            <FieldLabel htmlFor="cod" className="border-green-600 ">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>
                    {" "}
                    <Banknote stroke="green"></Banknote>{" "}
                  </FieldTitle>
                  <FieldDescription className={"text-[12px] sm:text-[14px]"}>
                    Cash On Delivery
                  </FieldDescription>
                </FieldContent>
                <RadioGroupItem value="COD" id="cod" />
              </Field>
            </FieldLabel>
            <FieldLabel htmlFor="card" className="border-blue-400  ">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>
                    <CreditCard stroke="oklch(70.7% 0.165 254.624)"></CreditCard>
                  </FieldTitle>
                  <FieldDescription className={"text-[12px] sm:text-[14px]"}>
                    Debit Card / Credit Card
                  </FieldDescription>
                </FieldContent>
                <RadioGroupItem value="CARD" id="card" />
              </Field>
            </FieldLabel>
            <FieldLabel htmlFor="upi" className="border-purple-500">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>
                    <IndianRupee stroke="purple"></IndianRupee>
                  </FieldTitle>
                  <FieldDescription className={"text-[12px] sm:text-[14px]"}>
                    UPI
                  </FieldDescription>
                </FieldContent>
                <RadioGroupItem value="UPI" id="upi" />
              </Field>
            </FieldLabel>
          </RadioGroup>
        </div>
      </div>
      <div>
        <Button
          onClick={handleCreateOrder}
          className={`${isCreateOrderPending || isCreateCartOrderPending ? "bg-orange-500 text-white" : "bg-primary text-foreground"} w-full `}>
          {isCreateOrderPending || isCreateCartOrderPending
            ? "Processing.."
            : "Place Order"}
        </Button>
      </div>
    </div>
  );
}
