import { useState } from "react";
import { ArrowUpRightIcon, MoreHorizontal } from "lucide-react";
import type { User } from "@/types/user";
import { Button } from "@/components/ui/button";
import UserDetails from "./UserDetails";
import UserStatusAction from "./UserStatusAction";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function UserActionsCell({ user }: { user: User }) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" className="h-4 w-8 p-0" />}
        >
          <span className="sr-only">Abrir menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Alterar Status</DropdownMenuLabel>

            <DropdownMenuItem closeOnClick={false}>
              <UserStatusAction user={user} />
            </DropdownMenuItem>

            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setDetailsOpen(true)}>
              Ver detalhes <ArrowUpRightIcon data-icon="inline-end" />
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <UserDetails
        user={user}
        open={detailsOpen}
        onOpenChange={setDetailsOpen}
      />
    </>
  );
}
