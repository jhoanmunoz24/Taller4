import * as React from "react"
import { cn } from "@/lib/utils"

function Field({ className, orientation, ...props }: React.ComponentProps<"div"> & { orientation?: "horizontal" }) {
  return (
    <div
      className={cn(
        "flex gap-2",
        orientation === "horizontal" && "flex-row items-center justify-between",
        !orientation && "flex-col gap-1",
        className
      )}
      {...props}
    />
  )
}

function FieldLabel({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("text-sm font-medium text-gray-700", className)}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-xs text-gray-500", className)}
      {...props}
    />
  )
}

function FieldGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("space-y-4", className)}
      {...props}
    />
  )
}

export { Field, FieldLabel, FieldDescription, FieldGroup }
