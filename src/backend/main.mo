import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";

import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  type SiteContentKey = {
    #heroTitle;
    #heroSubtitle;
    #heroTagline;
    #aboutTitle;
    #aboutText;
    #whatsappNumber;
    #mapEmbedUrl;
    #footerText;
    #contactAddress;
    #contactPhone1;
    #contactPhone2;
    #contactEmail;
    #contactGstin;
    #contactPan;
    #contactUdyam;
  };

  module SiteContentKey {
    public func compare(k1 : SiteContentKey, k2 : SiteContentKey) : Order.Order {
      switch (k1, k2) {
        case (#heroTitle, #heroTitle) { #equal };
        case (#heroTitle, _) { #less };
        case (_, #heroTitle) { #greater };

        case (#heroSubtitle, #heroSubtitle) { #equal };
        case (#heroSubtitle, _) { #less };
        case (_, #heroSubtitle) { #greater };

        case (#heroTagline, #heroTagline) { #equal };
        case (#heroTagline, _) { #less };
        case (_, #heroTagline) { #greater };

        case (#aboutTitle, #aboutTitle) { #equal };
        case (#aboutTitle, _) { #less };
        case (_, #aboutTitle) { #greater };

        case (#aboutText, #aboutText) { #equal };
        case (#aboutText, _) { #less };
        case (_, #aboutText) { #greater };

        case (#whatsappNumber, #whatsappNumber) { #equal };
        case (#whatsappNumber, _) { #less };
        case (_, #whatsappNumber) { #greater };

        case (#mapEmbedUrl, #mapEmbedUrl) { #equal };
        case (#mapEmbedUrl, _) { #less };
        case (_, #mapEmbedUrl) { #greater };

        case (#footerText, #footerText) { #equal };
        case (#footerText, _) { #less };
        case (_, #footerText) { #greater };

        case (#contactAddress, #contactAddress) { #equal };
        case (#contactAddress, _) { #less };
        case (_, #contactAddress) { #greater };

        case (#contactPhone1, #contactPhone1) { #equal };
        case (#contactPhone1, _) { #less };
        case (_, #contactPhone1) { #greater };

        case (#contactPhone2, #contactPhone2) { #equal };
        case (#contactPhone2, _) { #less };
        case (_, #contactPhone2) { #greater };

        case (#contactEmail, #contactEmail) { #equal };
        case (#contactEmail, _) { #less };
        case (_, #contactEmail) { #greater };

        case (#contactGstin, #contactGstin) { #equal };
        case (#contactGstin, _) { #less };
        case (_, #contactGstin) { #greater };

        case (#contactPan, #contactPan) { #equal };
        case (#contactPan, _) { #less };
        case (_, #contactPan) { #greater };

        case (#contactUdyam, #contactUdyam) { #equal };
        case (#contactUdyam, _) { #less };
        case (_, #contactUdyam) { #greater };
      };
    };
  };

  public type Service = {
    id : Nat;
    title : Text;
    description : Text;
    iconName : Text;
    isActive : Bool;
  };

  public type GalleryItem = {
    id : Nat;
    blobId : Text;
    caption : Text;
    order : Nat;
    isActive : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  // Persistent storage maps
  let contentStore = Map.empty<SiteContentKey, Text>();
  var nextServiceId = 1;
  let servicesStore = Map.empty<Nat, Service>();
  var nextGalleryId = 1;
  let galleryStore = Map.empty<Nat, GalleryItem>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  // Pre-seed persistent data
  do {
    // Seed persistent content store
    let initialContent : [(SiteContentKey, Text)] = [
      (#heroTitle, "Panda Welding and Cutting Solution"),
      (#heroSubtitle, "Professional Welding & Fabrication Services"),
      (#heroTagline, "Quality Craftsmanship | Precision Cutting | Reliable Solutions"),
      (#aboutTitle, "About Us"),
      (
        #aboutText,
        "Panda Welding and Cutting Solution is a trusted name in professional welding and metal fabrication services in Jodhpur. With years of expertise, we deliver high-quality welding, cutting, and steel fabrication solutions for residential, commercial, and industrial projects.",
      ),
      (#whatsappNumber, "8660385606"),
      (#mapEmbedUrl, ""),
      (
        #contactAddress,
        "Near Ranimangal Hospital, Main Sangariya Bypass, Shanti Nagar, Salawas Road, Jodhpur",
      ),
      (#contactPhone1, "8660385606"),
      (#contactPhone2, "6202330105"),
      (#contactEmail, "shreekhetlajisales5606@gmail.com"),
      (#contactGstin, "08MZUPK3525K1ZH"),
      (#contactPan, "MZUPK3525K"),
      (#contactUdyam, "UDYAM-RJ-22-0083942"),
      (
        #footerText,
        "© 2024 Panda Welding and Cutting Solution. All Rights Reserved.",
      ),
    ];

    for ((key, value) in initialContent.values()) {
      switch (contentStore.get(key)) {
        case (null) {
          contentStore.add(key, value);
        };
        case (?_) {
          // Do not overwrite existing persistent data
        };
      };
    };

    // Seed persistent services
    let initialServices : [Service] = [
      {
        id = nextServiceId;
        title = "Arc Welding";
        description = "Expert arc welding services for various metal fabrication needs.";
        iconName = "arc_welding";
        isActive = true;
      },
      {
        id = nextServiceId + 1;
        title = "MIG Welding";
        description = "Precision MIG welding for clean, strong joins on ferrous and non-ferrous metals.";
        iconName = "mig_welding";
        isActive = true;
      },
      {
        id = nextServiceId + 2;
        title = "TIG Welding";
        description = "Advanced TIG welding for high-quality, detailed metal work.";
        iconName = "tig_welding";
        isActive = true;
      },
      {
        id = nextServiceId + 3;
        title = "Steel Fabrication";
        description = "Comprehensive steel fabrication services for custom projects.";
        iconName = "steel_fabrication";
        isActive = true;
      },
      {
        id = nextServiceId + 4;
        title = "Gate & Grill Welding";
        description = "Custom gate and grill welding solutions for residential and commercial properties.";
        iconName = "gate_grill_welding";
        isActive = true;
      },
      {
        id = nextServiceId + 5;
        title = "Cutting Services";
        description = "Precision cutting services for a variety of materials and thicknesses.";
        iconName = "cutting_services";
        isActive = true;
      },
    ];

    for (service in initialServices.values()) {
      if (not servicesStore.containsKey(service.id)) {
        servicesStore.add(service.id, service);
      };
    };

    nextServiceId += 6;
  };

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Content Store Functions
  public shared ({ caller }) func setContent(key : SiteContentKey, value : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can modify content");
    };
    contentStore.add(key, value);
  };

  public query ({ caller }) func getContent(key : SiteContentKey) : async ?Text {
    contentStore.get(key);
  };

  public query ({ caller }) func getAllContent() : async [(SiteContentKey, Text)] {
    contentStore.toArray();
  };

  // Services CRUD
  public shared ({ caller }) func createService(title : Text, description : Text, iconName : Text) : async Service {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create services");
    };

    let service : Service = {
      id = nextServiceId;
      title;
      description;
      iconName;
      isActive = true;
    };

    servicesStore.add(nextServiceId, service);
    nextServiceId += 1;
    service;
  };

  public shared ({ caller }) func updateService(id : Nat, title : Text, description : Text, iconName : Text) : async Service {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update services");
    };

    switch (servicesStore.get(id)) {
      case (null) {
        Runtime.trap("Service not found");
      };
      case (?existing) {
        let updated : Service = {
          id;
          title;
          description;
          iconName;
          isActive = existing.isActive;
        };
        servicesStore.add(id, updated);
        updated;
      };
    };
  };

  public shared ({ caller }) func setServiceActive(id : Nat, isActive : Bool) : async Service {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update services");
    };

    switch (servicesStore.get(id)) {
      case (null) {
        Runtime.trap("Service not found");
      };
      case (?existing) {
        let updated : Service = {
          id;
          title = existing.title;
          description = existing.description;
          iconName = existing.iconName;
          isActive;
        };
        servicesStore.add(id, updated);
        updated;
      };
    };
  };

  public query ({ caller }) func getService(id : Nat) : async ?Service {
    servicesStore.get(id);
  };

  public query ({ caller }) func getAllServices() : async [Service] {
    servicesStore.values().toArray();
  };

  public query ({ caller }) func getActiveServices() : async [Service] {
    servicesStore.values().filter(func(s) { s.isActive }).toArray();
  };

  // Gallery CRUD
  public shared ({ caller }) func createGalleryItem(blobId : Text, caption : Text, order : Nat) : async GalleryItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create gallery items");
    };

    let item : GalleryItem = {
      id = nextGalleryId;
      blobId;
      caption;
      order;
      isActive = true;
    };

    galleryStore.add(nextGalleryId, item);
    nextGalleryId += 1;
    item;
  };

  public shared ({ caller }) func updateGalleryItem(id : Nat, caption : Text, order : Nat) : async GalleryItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update gallery items");
    };

    switch (galleryStore.get(id)) {
      case (null) {
        Runtime.trap("Gallery item not found");
      };
      case (?existing) {
        let updated : GalleryItem = {
          id;
          blobId = existing.blobId;
          caption;
          order;
          isActive = existing.isActive;
        };
        galleryStore.add(id, updated);
        updated;
      };
    };
  };

  public shared ({ caller }) func setGalleryItemActive(id : Nat, isActive : Bool) : async GalleryItem {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update gallery items");
    };

    switch (galleryStore.get(id)) {
      case (null) {
        Runtime.trap("Gallery item not found");
      };
      case (?existing) {
        let updated : GalleryItem = {
          id;
          blobId = existing.blobId;
          caption = existing.caption;
          order = existing.order;
          isActive;
        };
        galleryStore.add(id, updated);
        updated;
      };
    };
  };

  public shared ({ caller }) func deleteGalleryItem(id : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete gallery items");
    };

    if (not galleryStore.containsKey(id)) {
      Runtime.trap("Gallery item not found");
    };

    galleryStore.remove(id);
  };

  public query ({ caller }) func getGalleryItem(id : Nat) : async ?GalleryItem {
    galleryStore.get(id);
  };

  public query ({ caller }) func getAllGalleryItems() : async [GalleryItem] {
    galleryStore.values().toArray();
  };

  public query ({ caller }) func getActiveGalleryItems() : async [GalleryItem] {
    let activeItems = galleryStore.values().filter(func(g) { g.isActive }).toArray();
    activeItems.sort(
      func(a, b) {
        Nat.compare(a.order, b.order);
      }
    );
  };
};
