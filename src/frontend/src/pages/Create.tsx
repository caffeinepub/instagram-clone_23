import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { ImagePlus, MapPin, X } from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { ExternalBlob } from "../backend";
import { useApp } from "../context/AppContext";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export default function Create() {
  const { addPost } = useApp();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [location, setLocation] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col min-h-dvh items-center justify-center gap-4 px-6">
        <ImagePlus size={48} className="text-muted-foreground" />
        <h2 className="text-xl font-bold text-foreground">
          Sign in to create posts
        </h2>
        <p className="text-muted-foreground text-sm text-center">
          You need to be signed in to share photos.
        </p>
        <Button
          onClick={() => navigate({ to: "/" })}
          variant="outline"
          data-ocid="create.cancel_button"
        >
          Back to Feed
        </Button>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
  };

  const handleSubmit = async () => {
    if (!preview) return;
    setUploading(true);
    try {
      const resp = await fetch(preview);
      const blob = await resp.blob();
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const externalBlob = ExternalBlob.fromBytes(bytes).withUploadProgress(
        (pct) => setUploadProgress(pct),
      );
      const directURL = externalBlob.getDirectURL();
      addPost(directURL || preview, caption, location || undefined);
    } catch {
      addPost(
        `https://picsum.photos/seed/${Date.now()}/600/600`,
        caption,
        location || undefined,
      );
    }
    setUploading(false);
    toast.success("Post shared!");
    navigate({ to: "/" });
  };

  return (
    <div className="flex flex-col min-h-dvh">
      <header className="sticky top-0 z-40 bg-[oklch(0.1_0.007_258/0.95)] backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="p-1"
            data-ocid="create.cancel_button"
          >
            <X size={22} className="text-foreground" />
          </button>
          <h1 className="text-base font-bold text-foreground">New Post</h1>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={!preview || uploading}
            className="bg-like-red hover:bg-like-red/90 text-white text-sm font-semibold px-4"
            data-ocid="create.submit_button"
          >
            {uploading ? `${uploadProgress}%` : "Share"}
          </Button>
        </div>
      </header>

      <main className="flex-1 p-4 space-y-4">
        <motion.div
          className="aspect-square rounded-2xl border-2 border-dashed border-border overflow-hidden cursor-pointer bg-card relative flex items-center justify-center"
          whileTap={{ scale: 0.98 }}
          onClick={() => fileRef.current?.click()}
          data-ocid="create.dropzone"
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 text-muted-foreground">
              <ImagePlus size={48} />
              <p className="text-sm font-medium">Tap to select photo</p>
              <p className="text-xs">JPG, PNG, HEIC supported</p>
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
            data-ocid="create.upload_button"
          />
        </motion.div>

        <div className="flex items-start gap-3">
          <img
            src="https://i.pravatar.cc/150?img=9"
            alt="me"
            className="w-9 h-9 rounded-full object-cover flex-shrink-0 mt-1"
          />
          <Textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            className="flex-1 bg-transparent border-none outline-none resize-none text-sm min-h-[80px] px-0 focus-visible:ring-0"
            data-ocid="create.textarea"
          />
        </div>

        <div className="flex items-center gap-2 p-3 rounded-xl bg-card border border-border">
          <MapPin size={18} className="text-muted-foreground flex-shrink-0" />
          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Add location"
            className="border-none bg-transparent px-0 text-sm focus-visible:ring-0"
            data-ocid="create.input"
          />
        </div>
      </main>
    </div>
  );
}
