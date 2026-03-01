import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { GalleryItem, Service, SiteContentKey } from "../backend.d";
import { useActor } from "./useActor";

// ────────────────────────────────────────────────────────
// Site Content
// ────────────────────────────────────────────────────────

export function useGetAllContent() {
  const { actor, isFetching } = useActor();
  return useQuery<Map<string, string>>({
    queryKey: ["allContent"],
    queryFn: async () => {
      if (!actor) return new Map();
      const entries = await actor.getAllContent();
      return new Map(entries.map(([k, v]) => [k as string, v]));
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useSetContent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      key,
      value,
    }: { key: SiteContentKey; value: string }) => {
      if (!actor) throw new Error("Actor not available");
      await actor.setContent(key, value);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allContent"] });
    },
  });
}

// ────────────────────────────────────────────────────────
// Services
// ────────────────────────────────────────────────────────

export function useGetActiveServices() {
  const { actor, isFetching } = useActor();
  return useQuery<Service[]>({
    queryKey: ["activeServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveServices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}

export function useGetAllServices() {
  const { actor, isFetching } = useActor();
  return useQuery<Service[]>({
    queryKey: ["allServices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllServices();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useCreateService() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      description,
      iconName,
    }: {
      title: string;
      description: string;
      iconName: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createService(title, description, iconName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allServices"] });
      queryClient.invalidateQueries({ queryKey: ["activeServices"] });
    },
  });
}

export function useUpdateService() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      title,
      description,
      iconName,
    }: {
      id: bigint;
      title: string;
      description: string;
      iconName: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateService(id, title, description, iconName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allServices"] });
      queryClient.invalidateQueries({ queryKey: ["activeServices"] });
    },
  });
}

export function useSetServiceActive() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, isActive }: { id: bigint; isActive: boolean }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setServiceActive(id, isActive);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allServices"] });
      queryClient.invalidateQueries({ queryKey: ["activeServices"] });
    },
  });
}

// ────────────────────────────────────────────────────────
// Gallery
// ────────────────────────────────────────────────────────

export function useGetActiveGalleryItems() {
  const { actor, isFetching } = useActor();
  return useQuery<GalleryItem[]>({
    queryKey: ["activeGallery"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getActiveGalleryItems();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useGetAllGalleryItems() {
  const { actor, isFetching } = useActor();
  return useQuery<GalleryItem[]>({
    queryKey: ["allGallery"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGalleryItems();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useCreateGalleryItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      blobId,
      caption,
      order,
    }: {
      blobId: string;
      caption: string;
      order: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createGalleryItem(blobId, caption, order);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allGallery"] });
      queryClient.invalidateQueries({ queryKey: ["activeGallery"] });
    },
  });
}

export function useUpdateGalleryItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      caption,
      order,
    }: {
      id: bigint;
      caption: string;
      order: bigint;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateGalleryItem(id, caption, order);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allGallery"] });
      queryClient.invalidateQueries({ queryKey: ["activeGallery"] });
    },
  });
}

export function useDeleteGalleryItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteGalleryItem(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allGallery"] });
      queryClient.invalidateQueries({ queryKey: ["activeGallery"] });
    },
  });
}

export function useSetGalleryItemActive() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, isActive }: { id: bigint; isActive: boolean }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setGalleryItemActive(id, isActive);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allGallery"] });
      queryClient.invalidateQueries({ queryKey: ["activeGallery"] });
    },
  });
}

// ────────────────────────────────────────────────────────
// Auth
// ────────────────────────────────────────────────────────

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 60_000,
  });
}
