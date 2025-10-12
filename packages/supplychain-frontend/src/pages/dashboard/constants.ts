import { Building, CheckCircle, User } from "lucide-react";
import type { RoleOption } from "./types";

export const ROLE_OPTIONS: RoleOption[] = [
  {
    value: "SUPPLIER",
    icon: Building,
    label: "Supplier",
    description: "Provide and manage construction materials",
  },
  {
    value: "INSPECTOR",
    icon: CheckCircle,
    label: "Inspector",
    description: "Verify and inspect quality standards",
  },
  {
    value: "PUBLIC",
    icon: User,
    label: "Public",
    description: "Access public information and records",
  },
];
