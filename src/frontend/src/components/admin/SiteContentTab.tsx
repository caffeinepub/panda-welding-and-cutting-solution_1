import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SiteContentKey } from "../../backend.d";
import { useGetAllContent, useSetContent } from "../../hooks/useQueries";

const FIELD_CONFIGS: Array<{
  key: SiteContentKey;
  label: string;
  description: string;
  multiline?: boolean;
}> = [
  {
    key: SiteContentKey.heroTitle,
    label: "Hero Title",
    description: "Main title text on the hero banner (e.g. PANDA WELDING)",
  },
  {
    key: SiteContentKey.heroSubtitle,
    label: "Hero Subtitle",
    description: "Subtitle below main title (e.g. & CUTTING SOLUTION)",
  },
  {
    key: SiteContentKey.heroTagline,
    label: "Hero Tagline",
    description: "Tagline text below subtitle",
  },
  {
    key: SiteContentKey.aboutTitle,
    label: "About Section Title",
    description: "Title for the About Us section",
  },
  {
    key: SiteContentKey.aboutText,
    label: "About Text",
    description: "Main paragraph text for the About Us section",
    multiline: true,
  },
  {
    key: SiteContentKey.whatsappNumber,
    label: "WhatsApp Number",
    description:
      "Phone number for the WhatsApp button (digits only, e.g. 8660385606)",
  },
  {
    key: SiteContentKey.mapEmbedUrl,
    label: "Google Map Embed URL",
    description:
      "Full iframe src URL from Google Maps embed (go to Google Maps → Share → Embed a map → copy src URL)",
    multiline: true,
  },
  {
    key: SiteContentKey.contactAddress,
    label: "Contact Address",
    description: "Full business address shown in contact section",
    multiline: true,
  },
  {
    key: SiteContentKey.contactPhone1,
    label: "Phone Number 1",
    description: "Primary contact phone number",
  },
  {
    key: SiteContentKey.contactPhone2,
    label: "Phone Number 2",
    description: "Secondary contact phone number",
  },
  {
    key: SiteContentKey.contactEmail,
    label: "Email Address",
    description: "Contact email address",
  },
  {
    key: SiteContentKey.contactGstin,
    label: "GSTIN",
    description: "GST Identification Number",
  },
  {
    key: SiteContentKey.contactPan,
    label: "PAN",
    description: "Permanent Account Number",
  },
  {
    key: SiteContentKey.contactUdyam,
    label: "Udyam Number",
    description: "Udyam Registration Number",
  },
  {
    key: SiteContentKey.footerText,
    label: "Footer Copyright Text",
    description: "Copyright text shown in the footer",
  },
];

function ContentField({
  fieldKey,
  label,
  description,
  multiline,
  currentValue,
}: {
  fieldKey: SiteContentKey;
  label: string;
  description: string;
  multiline?: boolean;
  currentValue: string;
}) {
  const [value, setValue] = useState(currentValue);
  const { mutateAsync: setContent, isPending } = useSetContent();

  // Sync with backend
  useEffect(() => {
    setValue(currentValue);
  }, [currentValue]);

  const handleSave = async () => {
    try {
      await setContent({ key: fieldKey, value });
      toast.success(`${label} saved successfully`);
    } catch {
      toast.error(`Failed to save ${label}`);
    }
  };

  const hasChanges = value !== currentValue;

  return (
    <div className="border border-white/10 bg-steel-surface rounded-sm p-5 hover:border-yellow/20 transition-all duration-300">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          <Label className="font-display font-700 text-sm uppercase tracking-wider text-white">
            {label}
          </Label>
          <p className="text-white/40 text-xs font-body mt-1">{description}</p>
        </div>
        {hasChanges && (
          <span className="text-yellow text-xs font-mono uppercase tracking-wider flex-shrink-0">
            Unsaved
          </span>
        )}
      </div>

      {multiline ? (
        <Textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={3}
          className="bg-steel-elevated border-white/15 text-white placeholder:text-white/25 focus:border-yellow rounded-sm font-body resize-none mb-3"
        />
      ) : (
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="bg-steel-elevated border-white/15 text-white placeholder:text-white/25 focus:border-yellow rounded-sm font-body mb-3"
        />
      )}

      <Button
        onClick={handleSave}
        disabled={isPending || !hasChanges}
        size="sm"
        className="bg-yellow text-steel-deep font-display font-700 uppercase tracking-wider text-xs rounded-sm hover:bg-yellow/90 disabled:opacity-40"
      >
        {isPending ? (
          <Loader2 className="w-3 h-3 mr-1.5 animate-spin" />
        ) : (
          <Save className="w-3 h-3 mr-1.5" />
        )}
        Save
      </Button>
    </div>
  );
}

export default function SiteContentTab() {
  const { data: contentMap, isLoading } = useGetAllContent();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {["a", "b", "c", "d", "e", "f", "g", "h"].map((id) => (
          <Skeleton
            key={`content-sk-${id}`}
            className="h-36 bg-steel-surface"
          />
        ))}
      </div>
    );
  }

  const getValue = (key: SiteContentKey) =>
    contentMap?.get(key as string) ?? "";

  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display font-700 text-xl uppercase tracking-wider text-white mb-1">
          Site Content
        </h2>
        <p className="text-white/40 text-sm font-body">
          Edit all text content displayed on your website. Changes save
          individually.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FIELD_CONFIGS.map((config) => (
          <ContentField
            key={config.key}
            fieldKey={config.key}
            label={config.label}
            description={config.description}
            multiline={config.multiline}
            currentValue={getValue(config.key)}
          />
        ))}
      </div>
    </div>
  );
}
