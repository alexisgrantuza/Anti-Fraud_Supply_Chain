import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Mail, User } from "lucide-react";

export function PersonalInfoStep({
  name,
  setName,
  email,
  setEmail,
}: {
  name: string;
  setName: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-medium mb-2 bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
          Tell us about yourself
        </h2>
        <p className="text-zinc-300 font-medium">
          Your personal information helps us serve you better
        </p>
      </div>

      <div className="space-y-5 pt-4">
        <div>
          <Label htmlFor="name" className="text-zinc-300">
            Full Name
          </Label>
          <div className="relative mt-2">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="pl-12 bg-zinc-900/60 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-orange-600 focus:ring-orange-600/20"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="email" className="text-zinc-300">
            Email Address
          </Label>
          <div className="relative mt-2">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="john@example.com"
              className="pl-12 bg-zinc-900/60 border-zinc-700 text-white placeholder:text-zinc-500 focus:border-orange-600 focus:ring-orange-600/20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
