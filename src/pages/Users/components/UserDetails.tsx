import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import type { User } from "@/types/user";
import { useData } from "@/hooks/useData";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const formSchema = z.object({
  name: z
    .string()
    .min(5, "O nome deve ter pelo menos 5 caracteres.")
    .max(32, "O nome deve ter no máximo 32 caracteres.")
    .regex(
      /^[\p{L}][\p{L}' -]*$/u,
      "O nome deve conter apenas letras, espaços, apóstrofos ou hífens.",
    ),
  role: z.enum(["admin", "seller", "user"]),
  email: z.email("Insira um email válido."),
  country: z.string(),
  id: z.number().int(),
  status: z.enum(["active", "inactive"]),
});

type FormValues = z.infer<typeof formSchema>;

const roleLabels: Record<User["role"], string> = {
  admin: "Administrador",
  seller: "Vendedor",
  user: "Usuário",
};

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
  const nameInputId = `user-${user.id}-name`;
  const emailInputId = `user-${user.id}-email`;
  const countryInputId = `user-${user.id}-country`;
  // const idInputId = `user-${user.id}-id`;
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      status: user.status,
      country: user.country,
      role: user.role,
      // id: user.id,
    },
  });

  function saveUser(data: FormValues) {
    editUser(user.id, "name", data.name);
    editUser(user.id, "email", data.email);
    editUser(user.id, "status", data.status);
    editUser(user.id, "country", data.country);
    editUser(user.id, "role", data.role);
    // editUser(user.id, "id", data.id);
    form.reset(data);
    toast.success("Informações do usuário atualizadas.");
    onOpenChange(false);
  }

  function onSubmit(data: FormValues) {
    if (data.role !== user.role) {
      toast("Confirmar alteração do tipo de usuário?", {
        description: `Alterar de ${roleLabels[user.role]} para ${roleLabels[data.role]}?`,
        duration: Infinity,
        action: {
          label: "Confirmar",
          onClick: () => saveUser(data),
        },
        cancel: {
          label: "Cancelar",
          onClick: () => form.setValue("role", user.role),
        },
      });
      return;
    }

    saveUser(data);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Editar usuário</SheetTitle>
          <SheetDescription>Altere as informações do usuário.</SheetDescription>
        </SheetHeader>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col justify-between h-full gap-6 px-4"
        >
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={nameInputId}>Nome</FieldLabel>
                  <Input
                    {...field}
                    id={nameInputId}
                    aria-invalid={fieldState.invalid}
                  />
                  <span className="text-sm text-muted-foreground text-right">
                    ID: {user.id}
                  </span>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={emailInputId}>E-mail</FieldLabel>
                  <Input
                    {...field}
                    id={emailInputId}
                    type="email"
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* <Controller
              name="id"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={idInputId}>ID</FieldLabel>
                  <Input
                    {...field}
                    id={idInputId}
                    disabled
                    aria-invalid={fieldState.invalid}
                    className="text-right"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            /> */}

            <Controller
              name="role"
              control={form.control}
              render={({ field }) => (
                <FieldSet className="w-full max-w-xs">
                  <FieldLegend variant="label">Tipo</FieldLegend>
                  <RadioGroup
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <Field orientation="horizontal">
                      <RadioGroupItem value="admin" id="admin" />
                      <FieldLabel htmlFor="admin" className="font-normal">
                        Administrador
                      </FieldLabel>
                    </Field>
                    <Field orientation="horizontal">
                      <RadioGroupItem value="seller" id="seller" />
                      <FieldLabel htmlFor="seller" className="font-normal">
                        Vendedor
                      </FieldLabel>
                    </Field>
                    <Field orientation="horizontal">
                      <RadioGroupItem value="user" id="user" />
                      <FieldLabel htmlFor="user" className="font-normal">
                        Usuário
                      </FieldLabel>
                    </Field>
                  </RadioGroup>
                </FieldSet>
              )}
            />

            <Controller
              name="country"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor={countryInputId}>País</FieldLabel>
                  <Input
                    {...field}
                    id={countryInputId}
                    disabled
                    aria-invalid={fieldState.invalid}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="status"
              control={form.control}
              render={({ field }) => (
                <Field orientation="horizontal" className="w-fit">
                  <FieldLabel htmlFor="status">Status</FieldLabel>
                  <Switch
                    id="status"
                    checked={field.value === "active"}
                    onCheckedChange={(checked) =>
                      field.onChange(checked ? "active" : "inactive")
                    }
                  />
                  <span className="text-sm text-muted-foreground">
                    {field.value === "active" ? "Ativo" : "Inativo"}
                  </span>
                </Field>
              )}
            />
          </FieldGroup>

          <SheetFooter>
            <Button type="submit" disabled={!form.formState.isDirty}>
              Salvar alterações
            </Button>
            <SheetClose
              render={
                <Button type="button" variant="outline">
                  Fechar
                </Button>
              }
            />
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  );
}
