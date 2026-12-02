import { useState } from "react";
import type { User } from "@/types/user";
import { useData } from "@/hooks/useData";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface UserDetailsProps {
  user: User;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UserDetails({
  user,
  open,
  onOpenChange,
}: UserDetailsProps) {
  const { editUser } = useData();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  function handleSave() {
    editUser(user.id, "name", name);
    editUser(user.id, "email", email);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Editar usuário</SheetTitle>
          <SheetDescription>Altere as informações do usuário.</SheetDescription>
        </SheetHeader>

        <div className="grid gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="grid gap-3">
            <Label htmlFor="email">E-mail</Label>
            <Input
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <SheetFooter>
          <Button onClick={handleSave}>Salvar alterações</Button>

          <SheetClose render={<Button variant="outline">Fechar</Button>} />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
