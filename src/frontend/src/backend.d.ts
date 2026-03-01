import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Service {
    id: bigint;
    title: string;
    description: string;
    isActive: boolean;
    iconName: string;
}
export interface GalleryItem {
    id: bigint;
    order: bigint;
    isActive: boolean;
    caption: string;
    blobId: string;
}
export interface UserProfile {
    name: string;
}
export enum SiteContentKey {
    contactPhone1 = "contactPhone1",
    contactPhone2 = "contactPhone2",
    contactPan = "contactPan",
    aboutTitle = "aboutTitle",
    heroSubtitle = "heroSubtitle",
    whatsappNumber = "whatsappNumber",
    aboutText = "aboutText",
    contactEmail = "contactEmail",
    mapEmbedUrl = "mapEmbedUrl",
    heroTitle = "heroTitle",
    contactGstin = "contactGstin",
    contactUdyam = "contactUdyam",
    contactAddress = "contactAddress",
    footerText = "footerText",
    heroTagline = "heroTagline"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createGalleryItem(blobId: string, caption: string, order: bigint): Promise<GalleryItem>;
    createService(title: string, description: string, iconName: string): Promise<Service>;
    deleteGalleryItem(id: bigint): Promise<void>;
    getActiveGalleryItems(): Promise<Array<GalleryItem>>;
    getActiveServices(): Promise<Array<Service>>;
    getAllContent(): Promise<Array<[SiteContentKey, string]>>;
    getAllGalleryItems(): Promise<Array<GalleryItem>>;
    getAllServices(): Promise<Array<Service>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getContent(key: SiteContentKey): Promise<string | null>;
    getGalleryItem(id: bigint): Promise<GalleryItem | null>;
    getService(id: bigint): Promise<Service | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    setContent(key: SiteContentKey, value: string): Promise<void>;
    setGalleryItemActive(id: bigint, isActive: boolean): Promise<GalleryItem>;
    setServiceActive(id: bigint, isActive: boolean): Promise<Service>;
    updateGalleryItem(id: bigint, caption: string, order: bigint): Promise<GalleryItem>;
    updateService(id: bigint, title: string, description: string, iconName: string): Promise<Service>;
}
