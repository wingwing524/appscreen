"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface TemplateCardProps {
  template: {
    id: string;
    name: string;
    category: string;
    platform: string;
    thumbnailUrl: string;
    isPremium: boolean;
    creditCost: number;
  };
}

export function TemplateCard({ template }: TemplateCardProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleUseTemplate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${template.name} Project`,
          platform: template.platform,
          templateId: template.id,
        }),
      });

      if (!res.ok) throw new Error("Failed to create project");

      const project = await res.json();
      toast.success("Project created from template");
      router.push(`/editor/${project.id}`);
    } catch {
      toast.error("Failed to use template");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="overflow-hidden transition-colors hover:border-foreground/20">
      <CardHeader className="p-0">
        <div className="relative flex h-44 items-center justify-center bg-muted/50">
          <img
            src={template.thumbnailUrl}
            alt={template.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          {template.isPremium && (
            <Badge className="absolute right-2 top-2" variant="default">
              Premium
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <h3 className="truncate text-sm font-medium">{template.name}</h3>
        <p className="mt-1 text-xs capitalize text-muted-foreground">
          {template.category.replace("-", " ")}
        </p>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0">
        <Button
          variant="outline"
          className="w-full"
          onClick={handleUseTemplate}
          disabled={loading}
        >
          {loading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          Use Template
          {template.creditCost > 0 && ` (${template.creditCost} credits)`}
        </Button>
      </CardFooter>
    </Card>
  );
}
