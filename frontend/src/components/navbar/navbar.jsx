"use client";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Button } from "../ui/button";
import {
  BadgeQuestionMark,
  Headset,
  Heart,
  LogOut,
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { useLogout } from "@/hooks/useAuth";

export default function Navbar() {
  const router = useRouter();

  // GET CURRENT USER
  const { data: user } = useUser();
  // HANDLE LOGOUT

  const { mutate: LogoutMutate, isPending } = useLogout();

  return (
    <nav className=" relative flex items-center justify-between bg-primary p-2.5">
      <Link className=" text-[18px] font-semibold" href={"/"}>
        Luxerio
      </Link>

      <div className="flex gap-1 items-center">
        <div>
          <input
            type="search"
            placeholder="search products"
            className="text-[14px] p-2 bg-white rounded-full w-75 sm:block hidden"
            onFocus={() => {
              router.push("/products");
            }}
          />
          <Search
            className="sm:hidden block"
            onClick={() => {
              router.push("/products");
            }}></Search>
        </div>

        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                <User></User>
              </NavigationMenuTrigger>
              <NavigationMenuContent className="">
                {user ? (
                  <div className="text-[14px] bg-primary flex flex-col p-2 rounded-[10px]">
                    <span className="text-muted text-[12px]">Hello,</span>
                    <span className="font-semibold">{user?.username}</span>
                  </div>
                ) : (
                  <div className="flex gap-2 border-b py-2.5">
                    <Link
                      href={"/auth/login"}
                      className="flex-1 flex items-center justify-center font-semibold text-[14px] p-2 text-black bg-primary rounded-[10px]">
                      Login
                    </Link>
                    <Link
                      href={"/auth/signup"}
                      className="flex-1 flex items-center justify-center font-semibold text-[14px] p-2 text-black border border-zinc-300 bg-transparent rounded-[10px]">
                      Signup
                    </Link>
                  </div>
                )}
                <ul className="grid w-[200px]">
                  <li>
                    {user && user?.role === "user" && (
                      <NavigationMenuLink
                        render={
                          <Link
                            href="#"
                            className="flex-row items-center gap-2">
                            <User></User>
                            Profile
                          </Link>
                        }
                      />
                    )}
                    {user && user?.role === "user" && (
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/wishlist"
                            className="flex-row items-center gap-2">
                            <Heart></Heart>
                            Wishlist
                          </Link>
                        }
                      />
                    )}
                    {user && user?.role === "user" && (
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/cart"
                            className="flex-row items-center gap-2">
                            <ShoppingCart></ShoppingCart>
                            Cart
                          </Link>
                        }
                      />
                    )}
                    {user && user?.role === "user" && (
                      <NavigationMenuLink
                        render={
                          <Link
                            href="/orders"
                            className="flex-row items-center gap-2">
                            <ShoppingBag></ShoppingBag>
                            Orders
                          </Link>
                        }
                      />
                    )}
                    <NavigationMenuLink
                      render={
                        <Link href="#" className="flex-row items-center gap-2">
                          <BadgeQuestionMark></BadgeQuestionMark>
                          Help
                        </Link>
                      }
                    />
                    <NavigationMenuLink
                      render={
                        <Link href="#" className="flex-row items-center gap-2">
                          <Headset></Headset>
                          Contact
                        </Link>
                      }
                    />
                    {user && user?.role === "user" && (
                      <NavigationMenuLink
                        render={
                          <Button
                            onClick={LogoutMutate}
                            className="flex-row justify-baseline gap-2 bg-transparent text-red-500">
                            <LogOut></LogOut>
                            Logout
                          </Button>
                        }
                      />
                    )}
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </nav>
  );
}
