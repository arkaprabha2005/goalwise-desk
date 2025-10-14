import { useRole } from "@/contexts/RoleContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Shield, Users, User } from "lucide-react";

export function RoleSwitcher() {
  const { user, setRole } = useRole();

  const getRoleIcon = () => {
    switch (user.role) {
      case "admin":
        return <Shield className="h-4 w-4" />;
      case "manager":
        return <Users className="h-4 w-4" />;
      default:
        return <User className="h-4 w-4" />;
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarFallback>{user.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="text-sm font-medium">{user.name}</span>
        <Select value={user.role} onValueChange={(value) => setRole(value as any)}>
          <SelectTrigger className="h-7 w-32 border-0 bg-transparent px-0 text-xs focus:ring-0">
            <SelectValue>
              <div className="flex items-center gap-1.5">
                {getRoleIcon()}
                <span className="capitalize">{user.role}</span>
              </div>
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="employee">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Employee
              </div>
            </SelectItem>
            <SelectItem value="manager">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Manager
              </div>
            </SelectItem>
            <SelectItem value="admin">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Admin
              </div>
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
