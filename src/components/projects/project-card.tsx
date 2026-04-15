"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical, Pencil, Trash2, Copy, Type } from "lucide-react";
import { toast } from "sonner";

interface ProjectCardProps {
  project: {
    id: string;
    name: string;
    platform: string;
    thumbnailUrl: string | null;
    updatedAt: string;
  };
  onDeleted?: () => void;
}

export function ProjectCard({ project, onDeleted }: ProjectCardProps) {
  const [deleting, setDeleting] = useState(false);
  const [duplicating, setDuplicating] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [newName, setNewName] = useState(project.name);

  const handleDelete = async () => {
    if (!confirm(`Delete "${project.name}"? This cannot be undone.`)) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("Project deleted");
        onDeleted?.();
      } else {
        toast.error("Failed to delete project");
      }
    } catch {
      toast.error("Failed to delete project");
    } finally {
      setDeleting(false);
    }
  };

  const handleDuplicate = async () => {
    setDuplicating(true);
    try {
      const res = await fetch(`/api/projects/${project.id}/duplicate`, {
        method: "POST",
      });
      if (res.ok) {
        toast.success("Project duplicated");
        onDeleted?.(); // triggers refresh
      } else {
        toast.error("Failed to duplicate project");
      }
    } catch {
      toast.error("Failed to duplicate project");
    } finally {
      setDuplicating(false);
    }
  };

  const handleRename = async () => {
    if (!newName.trim() || newName === project.name) {
      setRenaming(false);
      return;
    }

    try {
      const res = await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName.trim() }),
      });
      if (res.ok) {
        toast.success("Project renamed");
        onDeleted?.(); // triggers refresh
      } else {
        toast.error("Failed to rename project");
      }
    } catch {
      toast.error("Failed to rename project");
    } finally {
      setRenaming(false);
    }
  };

  const platformLabel =
    project.platform === "ios"
      ? "iOS"
      : project.platform === "android"
        ? "Android"
        : "Both";

  const timeAgo = formatTimeAgo(new Date(project.updatedAt));

  return (
    <Card className="group relative overflow-hidden transition-colors hover:border-foreground/20">
      <Link href={`/editor/${project.id}`} className="absolute inset-0 z-0" />

      <CardHeader className="p-0">
        <div className="flex h-40 items-center justify-center bg-muted/50">
          {project.thumbnailUrl ? (
            <img
              src={project.thumbnailUrl}
              alt={project.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-4xl text-muted-foreground/30">
              {project.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="min-w-0 flex-1">
            {renaming ? (
              <div className="relative z-10 flex gap-1" onClick={(e) => e.preventDefault()}>
                <Input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleRename();
                    if (e.key === "Escape") setRenaming(false);
                  }}
                  onBlur={handleRename}
                  className="h-7 text-sm"
                  autoFocus
                />
              </div>
            ) : (
              <>
                <h3 className="truncate text-sm font-medium">{project.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{timeAgo}</p>
              </>
            )}
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-xs"
                  className="relative z-10 opacity-0 group-hover:opacity-100"
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              }
            />
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => window.location.href = `/editor/${project.id}`}>
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={(e) => {
                  e.preventDefault();
                  setRenaming(true);
                }}
              >
                <Type className="mr-2 h-4 w-4" />
                Rename
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleDuplicate}
                disabled={duplicating}
              >
                <Copy className="mr-2 h-4 w-4" />
                {duplicating ? "Duplicating..." : "Duplicate"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleDelete}
                disabled={deleting}
                className="text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0">
        <Badge variant="secondary" className="text-xs">
          {platformLabel}
        </Badge>
      </CardFooter>
    </Card>
  );
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 30) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}
