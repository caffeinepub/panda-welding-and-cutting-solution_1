import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { HttpAgent } from "@icp-sdk/core/agent";
import {
  Check,
  Edit2,
  Eye,
  EyeOff,
  ImagePlus,
  Loader2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import type { GalleryItem } from "../../backend.d";
import { useActor } from "../../hooks/useActor";
import {
  useCreateGalleryItem,
  useDeleteGalleryItem,
  useGetAllGalleryItems,
  useSetGalleryItemActive,
  useUpdateGalleryItem,
} from "../../hooks/useQueries";
import { StorageClient } from "../../utils/StorageClient";

function getBlobUrl(blobId: string): string | null {
  if (!blobId || blobId.startsWith("placeholder") || blobId === "") return null;
  // Return a deterministic URL pattern for blob IDs (using the storage gateway pattern)
  return `https://storage.caffeine.ai/blob/${blobId}`;
}

function GalleryItemRow({ item }: { item: GalleryItem }) {
  const [isEditing, setIsEditing] = useState(false);
  const [caption, setCaption] = useState(item.caption);
  const [order, setOrder] = useState(item.order.toString());
  const { mutateAsync: updateItem, isPending: isUpdating } =
    useUpdateGalleryItem();
  const { mutateAsync: deleteItem, isPending: isDeleting } =
    useDeleteGalleryItem();
  const { mutateAsync: setActive, isPending: isToggling } =
    useSetGalleryItemActive();

  const blobUrl = getBlobUrl(item.blobId);
  const isPlaceholder = !blobUrl;

  const handleSave = async () => {
    try {
      await updateItem({ id: item.id, caption, order: BigInt(order || "0") });
      toast.success("Gallery item updated");
      setIsEditing(false);
    } catch {
      toast.error("Failed to update gallery item");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this image permanently?")) return;
    try {
      await deleteItem(item.id);
      toast.success("Image deleted");
    } catch {
      toast.error("Failed to delete image");
    }
  };

  const handleToggle = async () => {
    try {
      await setActive({ id: item.id, isActive: !item.isActive });
    } catch {
      toast.error("Failed to update visibility");
    }
  };

  return (
    <div
      className={`border rounded-sm overflow-hidden transition-all duration-300 ${
        item.isActive
          ? "border-white/15 bg-steel-surface"
          : "border-white/8 bg-steel-surface/50 opacity-60"
      }`}
    >
      <div className="flex items-start gap-4 p-4">
        {/* Thumbnail */}
        <div className="w-20 h-16 flex-shrink-0 rounded-sm overflow-hidden bg-steel-elevated border border-white/10">
          {blobUrl ? (
            <img
              src={blobUrl}
              alt={item.caption}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImagePlus className="w-6 h-6 text-white/20" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-white/40 font-mono text-[10px] uppercase">
                    Caption
                  </Label>
                  <Input
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-xs h-8"
                  />
                </div>
                <div>
                  <Label className="text-white/40 font-mono text-[10px] uppercase">
                    Order
                  </Label>
                  <Input
                    type="number"
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-xs h-8"
                  />
                </div>
              </div>
              <div className="flex gap-1.5">
                <Button
                  onClick={handleSave}
                  disabled={isUpdating}
                  size="sm"
                  className="h-7 text-xs bg-yellow text-steel-deep rounded-sm font-display font-700"
                >
                  {isUpdating ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Check className="w-3 h-3" />
                  )}
                </Button>
                <Button
                  onClick={() => setIsEditing(false)}
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs text-white/50 rounded-sm"
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-display font-600 text-sm text-white uppercase tracking-wider truncate">
                  {item.caption || "No caption"}
                </span>
                <Badge
                  className={`text-[10px] font-mono rounded-sm px-1.5 ${
                    item.isActive
                      ? "bg-yellow/20 text-yellow border-yellow/30"
                      : "bg-white/5 text-white/30"
                  }`}
                >
                  {item.isActive ? "Visible" : "Hidden"}
                </Badge>
              </div>
              <div className="flex gap-2 text-white/25 font-mono text-[10px]">
                <span>Order: {item.order.toString()}</span>
                {isPlaceholder && (
                  <span className="text-yellow/40">· Placeholder</span>
                )}
              </div>
            </>
          )}
        </div>

        {/* Actions */}
        {!isEditing && (
          <div className="flex gap-1 flex-shrink-0">
            <Button
              onClick={() => setIsEditing(true)}
              variant="ghost"
              size="sm"
              className="p-1.5 text-white/40 hover:text-yellow rounded-sm h-7 w-7"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </Button>
            <Button
              onClick={handleToggle}
              disabled={isToggling}
              variant="ghost"
              size="sm"
              className="p-1.5 text-white/40 hover:text-yellow rounded-sm h-7 w-7"
            >
              {isToggling ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : item.isActive ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
            </Button>
            <Button
              onClick={handleDelete}
              disabled={isDeleting}
              variant="ghost"
              size="sm"
              className="p-1.5 text-white/40 hover:text-destructive rounded-sm h-7 w-7"
            >
              {isDeleting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function UploadForm() {
  const [caption, setCaption] = useState("");
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { actor } = useActor();
  const { mutateAsync: createGalleryItem } = useCreateGalleryItem();

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !actor) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Get storage config from actor
      type StorageConfig = {
        storageGatewayUrl: string;
        canisterId: string;
        projectId: string;
        bucket: string;
      };
      const actorAny = actor as unknown as Record<
        string,
        (...args: unknown[]) => Promise<unknown>
      >;
      const configResult = await actorAny._caffeineGetStorageConfig();
      const config = configResult as StorageConfig;

      const agent = await HttpAgent.create({
        host: "https://icp-api.io",
      });

      const storageClient = new StorageClient(
        config.bucket,
        config.storageGatewayUrl,
        config.canisterId,
        config.projectId,
        agent,
      );

      const bytes = new Uint8Array(await file.arrayBuffer());
      const { hash } = await storageClient.putFile(bytes, (pct) =>
        setUploadProgress(pct),
      );

      const { data: allItems } = { data: [] as { order: bigint }[] };
      const maxOrder = allItems.reduce(
        (max: bigint, item: { order: bigint }) =>
          item.order > max ? item.order : max,
        0n,
      );

      await createGalleryItem({
        blobId: hash,
        caption: caption || file.name,
        order: maxOrder + 1n,
      });

      toast.success("Image uploaded successfully");
      setCaption("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error(err);
      toast.error("Failed to upload image");
    } finally {
      setIsUploading(false);
      setUploadProgress(null);
    }
  };

  return (
    <div className="border border-yellow/20 bg-yellow/5 rounded-sm p-5">
      <h3 className="font-display font-700 text-sm uppercase tracking-wider text-yellow mb-4 flex items-center gap-2">
        <Upload className="w-4 h-4" />
        Upload New Image
      </h3>

      <div className="space-y-3">
        <div>
          <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest mb-1.5 block">
            Caption
          </Label>
          <Input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="e.g. Arc Welding Project"
            className="bg-steel-elevated border-white/15 text-white focus:border-yellow rounded-sm text-sm"
          />
        </div>

        <div>
          <Label className="text-white/50 font-mono text-[10px] uppercase tracking-widest mb-1.5 block">
            Image File
          </Label>
          <label
            className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-sm cursor-pointer transition-colors ${
              isUploading
                ? "border-yellow/40 bg-yellow/10"
                : "border-white/15 hover:border-yellow/40 hover:bg-yellow/5"
            }`}
          >
            {isUploading ? (
              <div className="text-center">
                <Loader2 className="w-6 h-6 text-yellow animate-spin mx-auto mb-2" />
                <span className="text-yellow text-xs font-mono">
                  Uploading...{" "}
                  {uploadProgress !== null ? `${uploadProgress}%` : ""}
                </span>
              </div>
            ) : (
              <div className="text-center">
                <ImagePlus className="w-6 h-6 text-white/30 mx-auto mb-2" />
                <span className="text-white/40 text-xs font-body">
                  Click to select image
                </span>
                <span className="text-white/20 text-xs font-mono block mt-1">
                  JPG, PNG, WEBP
                </span>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileUpload}
              disabled={isUploading}
            />
          </label>
        </div>
      </div>
    </div>
  );
}

export default function GalleryTab() {
  const { data: items, isLoading } = useGetAllGalleryItems();

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display font-700 text-xl uppercase tracking-wider text-white mb-1">
          Gallery
        </h2>
        <p className="text-white/40 text-sm font-body">
          Manage gallery images. Toggle visibility, edit captions, or upload new
          photos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload form */}
        <div className="lg:col-span-1">
          <UploadForm />

          <div className="mt-4 border border-white/10 bg-steel-surface rounded-sm p-4">
            <h4 className="font-display font-700 text-xs uppercase tracking-wider text-white/60 mb-2">
              Default Placeholders
            </h4>
            <p className="text-white/35 text-xs font-body leading-relaxed">
              When no gallery images are uploaded, the site shows 6 default
              placeholder photos. Upload your own images to replace them.
            </p>
          </div>
        </div>

        {/* Gallery items list */}
        <div className="lg:col-span-2 space-y-3">
          {isLoading ? (
            ["a", "b", "c", "d"].map((id) => (
              <Skeleton
                key={`gal-sk-${id}`}
                className="h-24 bg-steel-surface"
              />
            ))
          ) : items && items.length > 0 ? (
            [...items]
              .sort((a, b) => Number(a.order) - Number(b.order))
              .map((item) => (
                <GalleryItemRow key={item.id.toString()} item={item} />
              ))
          ) : (
            <div className="border border-white/10 rounded-sm p-12 text-center">
              <ImagePlus className="w-10 h-10 text-white/15 mx-auto mb-3" />
              <p className="text-white/30 text-sm font-body">
                No images uploaded yet
              </p>
              <p className="text-white/20 text-xs font-mono mt-1 uppercase tracking-wider">
                Upload your first image to get started
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
