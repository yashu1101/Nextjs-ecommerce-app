import { Spinner } from "@/components/ui/spinner";

export function LoadingSpinner({message}) {
  return (
    <div className="flex items-center gap-2">
      <Spinner className="size-4" /> <span>{message}</span>
    </div>
  );
}
