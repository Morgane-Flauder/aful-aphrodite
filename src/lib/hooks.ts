import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormProps } from "react-hook-form";
import type { ParseParams, ZodType } from "zod";

type Props<TSchema extends ZodType> = Omit<
  UseFormProps<TSchema["_input"]>,
  "resolver"
> & {
  schema: TSchema;
  schemaOptions?: Partial<ParseParams>;
};

export function useZodForm<TSchema extends ZodType>({
  schema,
  schemaOptions,
  ...props
}: Props<TSchema>) {
  return useForm<TSchema["_input"]>({
    ...props,
    resolver: zodResolver(schema, schemaOptions),
  });
}
