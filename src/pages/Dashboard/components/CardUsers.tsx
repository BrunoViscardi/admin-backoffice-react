import {
  Card,
  CardAction,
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
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

import { useData } from "@/hooks/useData";

import { ArrowUpRightIcon } from "lucide-react";

export default function CardUsers() {
  const navigate = useNavigate();
  const { users } = useData();
  const userCount = users ? users.length : 0;
  const activeUsers = users
    ? users.filter((user) => user.status === "active")
    : [];
  const activeUserCount = activeUsers.length;

  function getInitials(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    const first = words[0];
    const last = words.length > 1 ? words[words.length - 1] : undefined;

    return `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase();
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle>Usuários</CardTitle>
        <CardDescription>{userCount} usuários cadastrados</CardDescription>
        <CardAction>Card Action</CardAction>
      </CardHeader>
      <CardContent>
        <AvatarGroup className="gap-2 [&>*+*]:ml-0">
          {activeUsers.slice(0, 3).map((user) => (
            <Avatar size="lg" key={user.id}>
              <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              <AvatarBadge className="bg-green-600 dark:bg-green-800" />
            </Avatar>
          ))}
          {activeUserCount > 3 && (
            <AvatarGroupCount>+{activeUserCount - 3}</AvatarGroupCount>
          )}
        </AvatarGroup>
      </CardContent>
      <CardFooter>
        <Button onClick={() => navigate("/users")}>
          Ver todos os usuários <ArrowUpRightIcon data-icon="inline-end" />
        </Button>
      </CardFooter>
    </Card>
  );
}
