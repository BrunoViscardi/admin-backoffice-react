import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { useData } from "@/hooks/useData";
import type { Order } from "@/types/order";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";

const formSchema = z.object({
  status: z.enum(["completed", "processing", "pending", "cancelled"]),
});

type FormValues = z.infer<typeof formSchema>;

const roleLabels: Record<Order["status"], string> = {
  completed: "Concluído",
  processing: "Em Processamento",
  pending: "Pendente",
  cancelled: "Cancelado",
};

interface OrderDetailsProps {
  order: Order;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function OrderDetails({
  order,
  open,
  onOpenChange,
}: OrderDetailsProps) {
  const { users, orderItems, editOrderStatus } = useData();
  const usersById = new Map(users.map(({ id, name }) => [id, name] as const));
  const clientName = usersById.get(order.clientId) ?? "Não encontrado";
  const sellerName = usersById.get(order.sellerId) ?? "Não encontrado";
  const items = orderItems.filter((item) => item.orderId === order.id);
  const itemsTotal = items.reduce(
    (total, item) => total + item.quantity * item.unitPrice,
    0,
  );
  const currencyFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      status: order.status,
    },
  });

  function saveOrder(data: FormValues) {
    editOrderStatus(order.id, data.status);
    form.reset(data);
    toast.success("Status do pedido atualizado.");
    onOpenChange(false);
  }

  function onSubmit(data: FormValues) {
    if (data.status !== order.status) {
      toast("Confirmar alteração do status do pedido?", {
        description: `Alterar de ${roleLabels[order.status]} para ${roleLabels[data.status]}?`,
        duration: Infinity,
        action: {
          label: "Confirmar",
          onClick: () => saveOrder(data),
        },
        cancel: {
          label: "Cancelar",
          onClick: () => form.setValue("status", order.status),
        },
      });
      return;
    }

    saveOrder(data);
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Detalhes do pedido</SheetTitle>
          <SheetDescription className="flex flex-col gap-1">
            <span>ID: {order.id} </span>
            <span>
              {" "}
              Data: {new Date(order.date).toLocaleDateString("pt-BR")}
            </span>
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="h-[calc(100vh-7.5rem)]">
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col justify-between h-full gap-6 px-4"
          >
            <FieldGroup>
              <Field>
                <FieldLabel>Nome do Cliente</FieldLabel>
                <Input value={clientName} disabled />
                <span className="text-sm text-muted-foreground text-right">
                  ID: {order.clientId}
                </span>
              </Field>

              <Field>
                <FieldLabel>Nome do Vendedor</FieldLabel>
                <Input value={sellerName} disabled />
                <span className="text-sm text-muted-foreground text-right">
                  ID: {order.sellerId}
                </span>
              </Field>

              <FieldSet className="gap-2">
                <FieldLegend variant="label">Itens do pedido</FieldLegend>
                {items.length > 0 ? (
                  <div className="overflow-hidden rounded-lg border border-input">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Produto</TableHead>
                          <TableHead>Qtd.</TableHead>
                          <TableHead>Preço unitário</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {items.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell>{item.quantity}</TableCell>
                            <TableCell>
                              {currencyFormatter.format(item.unitPrice)}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                      <TableFooter>
                        <TableRow>
                          <TableCell colSpan={2}>Total</TableCell>
                          <TableCell>
                            {currencyFormatter.format(itemsTotal)}
                          </TableCell>
                        </TableRow>
                      </TableFooter>
                    </Table>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Nenhum item encontrado para este pedido.
                  </p>
                )}
              </FieldSet>

              <FieldSeparator />

              <Controller
                name="status"
                control={form.control}
                render={({ field }) => (
                  <FieldSet className="w-full max-w-xs">
                    <FieldLegend variant="label">Status</FieldLegend>
                    <FieldDescription>
                      Alterar o status do pedido.
                    </FieldDescription>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <Field orientation="horizontal">
                        <RadioGroupItem value="completed" id="completed" />
                        <FieldLabel htmlFor="completed" className="font-normal">
                          Concluído
                        </FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <RadioGroupItem value="processing" id="processing" />
                        <FieldLabel
                          htmlFor="processing"
                          className="font-normal"
                        >
                          Processando
                        </FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <RadioGroupItem value="pending" id="pending" />
                        <FieldLabel htmlFor="pending" className="font-normal">
                          Pendente
                        </FieldLabel>
                      </Field>
                      <Field orientation="horizontal">
                        <RadioGroupItem value="cancelled" id="cancelled" />
                        <FieldLabel htmlFor="cancelled" className="font-normal">
                          Cancelado
                        </FieldLabel>
                      </Field>
                    </RadioGroup>
                  </FieldSet>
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
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
