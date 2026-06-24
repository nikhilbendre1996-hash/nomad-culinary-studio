"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState, use, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import imageCompression from "browser-image-compression";

export default function CampaignDetailPage({
  params,
}: {
  params: Promise<{ id: Id<"campaigns"> }>;
}) {
  const unwrappedParams = use(params);
  const campaignId = unwrappedParams.id;
  
  const campaigns = useQuery(api.campaigns.list, {});
  const campaign = campaigns?.find((c) => c._id === campaignId);
  const updateCampaign = useMutation(api.campaigns.update);

  const frames = useQuery(api.frames.list, { campaignId });
  const createFrame = useMutation(api.frames.create);
  const deleteFrame = useMutation(api.frames.remove);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);

  // Frame form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [format, setFormat] = useState("");
  const [note, setNote] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleToggleActive = async () => {
    if (!campaign) return;
    await updateCampaign({ id: campaign._id, isActive: !campaign.isActive });
  };

  const handleAddFrame = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return alert("Please select an image.");

    setIsUploading(true);
    try {
      // 1. Compress Image (Bypass for GIFs to preserve animation)
      let fileToUpload = selectedFile;
      if (selectedFile.type !== "image/gif") {
        const options = {
          maxSizeMB: 1, // Max 1MB
          maxWidthOrHeight: 1920,
          useWebWorker: true,
        };
        try {
          fileToUpload = await imageCompression(selectedFile, options);
        } catch (err) {
          console.warn("Compression failed, uploading original file:", err);
        }
      }

      // 2. Get Upload URL from Convex
      const postUrl = await generateUploadUrl();

      // 3. Upload to Convex Storage
      const result = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": fileToUpload.type },
        body: fileToUpload,
      });
      const { storageId } = await result.json();

      // 4. Save Frame in Database
      await createFrame({
        campaignId,
        title,
        category,
        format,
        note,
        imageId: storageId,
        order: (frames?.length || 0) + 1,
      });

      // Reset form
      setTitle("");
      setCategory("");
      setFormat("");
      setNote("");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload frame. See console.");
    } finally {
      setIsUploading(false);
    }
  };

  if (campaigns === undefined || frames === undefined) {
    return <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8 flex items-center justify-center">Loading...</div>;
  }

  if (!campaign) {
    return <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8">Campaign not found.</div>;
  }

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <Link href="/admin" className="text-neutral-400 hover:text-white mb-6 inline-block text-sm flex items-center gap-2">
          &larr; Back to Dashboard
        </Link>

        <header className="flex justify-between items-start mb-12 pb-6 border-b border-neutral-800">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">{campaign.title}</h1>
            <p className="text-neutral-400">Manage frames and visibility for this campaign.</p>
          </div>
          <button
            onClick={handleToggleActive}
            className={`px-4 py-2 rounded-md font-medium text-sm transition ${
              campaign.isActive
                ? "bg-neutral-800 text-neutral-200 hover:bg-neutral-700"
                : "bg-green-600 text-white hover:bg-green-500"
            }`}
          >
            {campaign.isActive ? "Unpublish Campaign" : "Publish Campaign"}
          </button>
        </header>

        <div className="grid md:grid-cols-[1fr_300px] gap-12">
          {/* Main Content: Frames List */}
          <section>
            <h2 className="text-xl font-semibold mb-6">Frames ({frames.length})</h2>
            
            <div className="grid gap-6">
              {frames.length === 0 ? (
                <p className="text-neutral-500 p-8 text-center border border-dashed border-neutral-800 rounded-lg">
                  No frames added yet. Use the form to add your first frame.
                </p>
              ) : (
                frames.map((frame, index) => (
                  <div key={frame._id} className="flex gap-6 bg-neutral-900 p-4 rounded-lg border border-neutral-800">
                    <div className="relative w-28 aspect-[4/5] flex-shrink-0 bg-neutral-950 rounded-md overflow-hidden border border-neutral-800">
                      {frame.imageUrl && (
                        <Image
                          src={frame.imageUrl}
                          alt={frame.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex justify-between items-start mb-2">
                        <div className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">
                          Frame {String(index + 1).padStart(2, "0")} &bull; {frame.category}
                        </div>
                        <button
                          onClick={() => {
                            if (confirm("Delete this frame?")) {
                              deleteFrame({ id: frame._id });
                            }
                          }}
                          className="text-red-400 hover:text-red-300 text-sm"
                        >
                          Delete
                        </button>
                      </div>
                      <h3 className="text-xl font-bold mb-1">{frame.title}</h3>
                      <p className="text-neutral-400 text-sm mb-3">{frame.note}</p>
                      <div className="inline-block px-2 py-1 bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-300">
                        {frame.format}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Sidebar: Add Frame Form */}
          <aside>
            <div className="bg-neutral-900 p-6 rounded-lg border border-neutral-800 sticky top-8">
              <h2 className="text-lg font-semibold mb-6">Add New Frame</h2>
              
              <form onSubmit={handleAddFrame} className="flex flex-column flex-col gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Launch Cut"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-sm text-white focus:border-neutral-600 focus:outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">Category</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                    placeholder="e.g. Campaign stills"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-sm text-white focus:border-neutral-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">Format</label>
                  <input
                    type="text"
                    value={format}
                    onChange={(e) => setFormat(e.target.value)}
                    required
                    placeholder="e.g. 4:5 / Paid social"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-sm text-white focus:border-neutral-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">Note (Description)</label>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    required
                    rows={3}
                    placeholder="A short note about this frame..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded p-2 text-sm text-white focus:border-neutral-600 focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-400 mb-1">Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    required
                    className="w-full text-sm text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-neutral-800 file:text-white hover:file:bg-neutral-700 cursor-pointer"
                  />
                  <p className="text-[10px] text-neutral-500 mt-1">Image will be auto-compressed before upload.</p>
                </div>

                <button
                  type="submit"
                  disabled={isUploading || !selectedFile}
                  className="w-full mt-4 py-2 bg-white text-black font-semibold rounded hover:bg-neutral-200 transition disabled:opacity-50 text-sm"
                >
                  {isUploading ? "Uploading & Saving..." : "Add Frame"}
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
