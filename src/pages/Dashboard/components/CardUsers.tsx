import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarBadge,
} from "@/components/ui/avatar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ScrollArea } from "@/components/ui/scroll-area";

import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

import { useData } from "@/hooks/useData";

import { ArrowUpRightIcon } from "lucide-react";

export default function CardUsers() {
  const navigate = useNavigate();
  const { users } = useData();
  const registeredUsers = users
    ? users.filter((user) => user.role === "user")
    : [];
  const registeredUserCount = registeredUsers.length;
  const activeRegisteredUsers = registeredUsers.filter(
    (user) => user.status === "active",
  );
  const activeSellers = users
    ? users.filter((user) => user.role === "seller" && user.status === "active")
    : [];
  const activeAdmins = users
    ? users.filter((user) => user.role === "admin" && user.status === "active")
    : [];

  function getInitials(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    const first = words[0];
    const last = words.length > 1 ? words[words.length - 1] : undefined;

    return `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase();
  }
  return (
    <>
      <Card className="h-full w-full max-w-[320px]">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
            {registeredUserCount}
          </CardTitle>
          <CardDescription> Usuários cadastrados</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <AvatarGroup className="justify-center gap-2 [&>*+*]:ml-0">
            {activeRegisteredUsers.slice(0, 3).map((user) => (
              <Avatar size="lg" key={user.id}>
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                <AvatarBadge className="bg-green-600 dark:bg-green-800" />
              </Avatar>
            ))}
            {activeRegisteredUsers.length > 3 && (
              <AvatarGroupCount>
                +{activeRegisteredUsers.length - 3}
              </AvatarGroupCount>
            )}
          </AvatarGroup>

          <Accordion defaultValue={["item-1"]}>
            <AccordionItem value="item-1">
              <AccordionTrigger>
                Vendedores ativos ({activeSellers.length})
              </AccordionTrigger>
              <AccordionContent>
                <ScrollArea className="h-24 w-full">
                  <div className="space-y-1">
                    {activeSellers.length > 0 ? (
                      activeSellers.map((seller) => (
                        <div
                          className="flex items-center gap-3"
                          key={seller.id}
                        >
                          <Avatar size="lg">
                            <AvatarFallback>
                              {getInitials(seller.name)}
                            </AvatarFallback>
                            <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                          </Avatar>
                          <span>{seller.name}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Nenhum vendedor ativo.
                      </p>
                    )}
                  </div>
                </ScrollArea>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                Administradores ativos ({activeAdmins.length})
              </AccordionTrigger>
              <AccordionContent>
                <ScrollArea className="h-24 w-full">
                  <div className="space-y-1">
                    {activeAdmins.length > 0 ? (
                      activeAdmins.map((admin) => (
                        <div className="flex items-center gap-3" key={admin.id}>
                          <Avatar size="lg">
                            <AvatarFallback>
                              {getInitials(admin.name)}
                            </AvatarFallback>
                            <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                          </Avatar>
                          <span>{admin.name}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Nenhum administrador ativo.
                      </p>
                    )}
                  </div>
                </ScrollArea>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
        <CardFooter className="mt-auto justify-center">
          <Button onClick={() => navigate("/users")}>
            Ver todos os usuários <ArrowUpRightIcon data-icon="inline-end" />
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}
