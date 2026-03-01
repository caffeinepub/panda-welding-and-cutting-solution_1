import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  Check,
  Edit2,
  Loader2,
  Plus,
  Power,
  PowerOff,
  Save,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Service } from "../../backend.d";
import {
  useCreateService,
  useGetAllServices,
  useSetServiceActive,
  useUpdateService,
} from "../../hooks/useQueries";

function ServiceRow({ service }: { service: Service }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(service.title);
  const [description, setDescription] = useState(service.description);
  const [iconName, setIconName] = useState(service.iconName);

  const { mutateAsync: updateService, isPending: isUpdating } =
    useUpdateService();
  const { mutateAsync: setActive, isPending: isToggling } =
    useSetServiceActive();

  const handleSave = async () => {
    try {
      await updateService({ id: service.id, title, description, iconName });
      toast.success("Service updated");
      setIsEditing(false);
    } catch {
      toast.error("Failed to update service");
    }
  };

  const handleCancel = () => {
    setTitle(service.title);
    setDescription(service.description);
    setIconName(service.iconName);
    setIsEditing(false);
  };

  const handleToggleActive = async () => {
    try {
      await setActive({ id: service.id, isActive: !service.isActive });
      toast.success(
        service.isActive ? "Service deactivated" : "Service activated",
      );
    } catch {
      toast.error("Failed to update service status");
    }
  };

  return (
    <div
      className={`border rounded-sm p-5 transition-all duration-300 ${
        service.isActive
          ? "border-white/15 bg-steel-surface"
          : "border-white/8 bg-steel-surface/50 opacity-60"
      }`}
    >
      {isEditing ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest">
                Title
              </Label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest">
                Icon Name (Lucide)
              </Label>
              <Input
                value={iconName}
                onChange={(e) => setIconName(e.target.value)}
                placeholder="e.g. Zap, Cpu, Flame"
                className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-sm"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest">
              Description
            </Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-sm resize-none"
            />
          </div>
          <div className="flex gap-2">
            <Button
              onClick={handleSave}
              disabled={isUpdating}
              size="sm"
              className="bg-yellow text-steel-deep font-display font-700 uppercase tracking-wider text-xs rounded-sm"
            >
              {isUpdating ? (
                <Loader2 className="w-3 h-3 mr-1 animate-spin" />
              ) : (
                <Check className="w-3 h-3 mr-1" />
              )}
              Save
            </Button>
            <Button
              onClick={handleCancel}
              variant="ghost"
              size="sm"
              className="text-white/50 hover:text-white rounded-sm text-xs"
            >
              <X className="w-3 h-3 mr-1" />
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display font-700 text-base uppercase tracking-wider text-white">
                {service.title}
              </h3>
              <Badge
                variant={service.isActive ? "default" : "secondary"}
                className={`text-[10px] font-mono uppercase rounded-sm px-1.5 ${
                  service.isActive
                    ? "bg-yellow/20 text-yellow border-yellow/30"
                    : "bg-white/5 text-white/30"
                }`}
              >
                {service.isActive ? "Active" : "Inactive"}
              </Badge>
            </div>
            <p className="text-white/50 text-sm font-body line-clamp-2">
              {service.description}
            </p>
            <p className="text-white/25 font-mono text-xs mt-1">
              icon: {service.iconName}
            </p>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button
              onClick={() => setIsEditing(true)}
              variant="ghost"
              size="sm"
              className="text-white/50 hover:text-yellow hover:bg-yellow/10 rounded-sm p-2"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
            <Button
              onClick={handleToggleActive}
              disabled={isToggling}
              variant="ghost"
              size="sm"
              className={`rounded-sm p-2 ${
                service.isActive
                  ? "text-white/50 hover:text-destructive hover:bg-destructive/10"
                  : "text-white/30 hover:text-yellow hover:bg-yellow/10"
              }`}
            >
              {isToggling ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : service.isActive ? (
                <PowerOff className="w-4 h-4" />
              ) : (
                <Power className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function AddServiceForm({ onClose }: { onClose: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [iconName, setIconName] = useState("Flame");
  const { mutateAsync: createService, isPending } = useCreateService();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;
    try {
      await createService({ title, description, iconName });
      toast.success("Service created");
      onClose();
    } catch {
      toast.error("Failed to create service");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-yellow/30 bg-yellow/5 rounded-sm p-5 space-y-3"
    >
      <h3 className="font-display font-700 text-sm uppercase tracking-wider text-yellow">
        New Service
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest">
            Title *
          </Label>
          <Input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Arc Welding"
            className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-sm"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest">
            Icon (Lucide name)
          </Label>
          <Input
            value={iconName}
            onChange={(e) => setIconName(e.target.value)}
            placeholder="e.g. Zap, Cpu, Flame"
            className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-sm"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest">
          Description *
        </Label>
        <Textarea
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description of the service"
          rows={2}
          className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-sm resize-none"
        />
      </div>
      <div className="flex gap-2">
        <Button
          type="submit"
          disabled={isPending}
          size="sm"
          className="bg-yellow text-steel-deep font-display font-700 uppercase tracking-wider text-xs rounded-sm"
        >
          {isPending ? (
            <Loader2 className="w-3 h-3 mr-1 animate-spin" />
          ) : (
            <Plus className="w-3 h-3 mr-1" />
          )}
          Create
        </Button>
        <Button
          type="button"
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="text-white/50 hover:text-white rounded-sm text-xs"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function ServicesTab() {
  const { data: services, isLoading } = useGetAllServices();
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display font-700 text-xl uppercase tracking-wider text-white mb-1">
            Services
          </h2>
          <p className="text-white/40 text-sm font-body">
            Manage your service offerings shown on the website.
          </p>
        </div>
        <Button
          onClick={() => setShowAddForm(true)}
          size="sm"
          className="bg-yellow text-steel-deep font-display font-700 uppercase tracking-wider text-xs rounded-sm hover:bg-yellow/90"
        >
          <Plus className="w-3 h-3 mr-1.5" />
          Add Service
        </Button>
      </div>

      <div className="space-y-3">
        {showAddForm && (
          <AddServiceForm onClose={() => setShowAddForm(false)} />
        )}

        {isLoading
          ? ["a", "b", "c", "d"].map((id) => (
              <Skeleton
                key={`svc-sk-${id}`}
                className="h-24 bg-steel-surface"
              />
            ))
          : services?.map((service) => (
              <ServiceRow key={service.id.toString()} service={service} />
            ))}
      </div>
    </div>
  );
}
