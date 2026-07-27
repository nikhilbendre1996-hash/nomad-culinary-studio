"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { useState, use, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import imageCompression from "browser-image-compression";

interface Frame {
  _id: Id<"frames">;
  _creationTime: number;
  campaignId: Id<"campaigns">;
  title: string;
  category: string;
  format: string;
  note: string;
  imageId: Id<"_storage">;
  order: number;
  imageUrl: string | null;
}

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
  const updateFrame = useMutation(api.frames.update);
  const reorderFrames = useMutation(api.frames.reorder);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);

  const [localFrames, setLocalFrames] = useState<Frame[]>([]);
  const [isDirty, setIsDirty] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Frame form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [format, setFormat] = useState("");
  const [note, setNote] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Frame editing state
  const [editingFrameId, setEditingFrameId] = useState<Id<"frames"> | null>(null);
  const [editFrameTitle, setEditFrameTitle] = useState("");
  const [editFrameCategory, setEditFrameCategory] = useState("");
  const [editFrameFormat, setEditFrameFormat] = useState("");
  const [editFrameNote, setEditFrameNote] = useState("");

  useEffect(() => {
    if (frames && !isDirty) {
      setLocalFrames(frames);
    }
  }, [frames, isDirty]);

  const handleToggleActive = async () => {
    if (!campaign) return;
    await updateCampaign({ id: campaign._id, isActive: !campaign.isActive });
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.effectAllowed = "move";
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const updatedFrames = [...localFrames];
    const draggedItem = updatedFrames[draggedIndex];
    
    updatedFrames.splice(draggedIndex, 1);
    updatedFrames.splice(index, 0, draggedItem);

    setDraggedIndex(index);
    setLocalFrames(updatedFrames);
    setIsDirty(true);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const updatedFrames = [...localFrames];
    const temp = updatedFrames[index];
    updatedFrames[index] = updatedFrames[index - 1];
    updatedFrames[index - 1] = temp;
    setLocalFrames(updatedFrames);
    setIsDirty(true);
  };

  const handleMoveDown = (index: number) => {
    if (index === localFrames.length - 1) return;
    const updatedFrames = [...localFrames];
    const temp = updatedFrames[index];
    updatedFrames[index] = updatedFrames[index + 1];
    updatedFrames[index + 1] = temp;
    setLocalFrames(updatedFrames);
    setIsDirty(true);
  };

  const handleSaveChanges = async () => {
    setIsSaving(true);
    try {
      await reorderFrames({
        campaignId,
        orderedIds: localFrames.map((f) => f._id),
      });
      setIsDirty(false);
    } catch (error) {
      console.error("Failed to save frame order:", error);
      alert("Failed to save frame order. See console.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDiscardChanges = () => {
    if (frames) {
      setLocalFrames(frames);
      setIsDirty(false);
    }
  };

  const handleDeleteFrame = async (id: Id<"frames">) => {
    if (isDirty) {
      if (
        !confirm(
          "You have unsaved order changes. Deleting this frame will discard unsaved order modifications. Proceed?"
        )
      ) {
        return;
      }
    }
    if (confirm("Delete this frame?")) {
      await deleteFrame({ id });
      setIsDirty(false);
    }
  };

  const handleSaveFrameEdit = async (id: Id<"frames">) => {
    try {
      await updateFrame({
        id,
        title: editFrameTitle,
        category: editFrameCategory,
        format: editFrameFormat,
        note: editFrameNote,
      });
      setEditingFrameId(null);
    } catch (error) {
      console.error("Failed to save frame edits:", error);
      alert("Failed to save frame changes. See console.");
    }
  };

  const handleAddFrame = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDirty) {
      alert("Please save or discard your order changes before adding a new frame.");
      return;
    }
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
        order: localFrames.length + 1,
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
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8 font-sans pb-28">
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
            <h2 className="text-xl font-semibold mb-6">Frames ({localFrames.length})</h2>
            
            <div className="grid gap-6">
              {localFrames.length === 0 ? (
                <p className="text-neutral-500 p-8 text-center border border-dashed border-neutral-800 rounded-lg">
                  No frames added yet. Use the form to add your first frame.
                </p>
              ) : (
                localFrames.map((frame, index) => (
                  <div
                    key={frame._id}
                    draggable={editingFrameId !== frame._id}
                    onDragStart={(e) => handleDragStart(e, index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragEnd={handleDragEnd}
                    className={`flex gap-4 bg-neutral-900 p-4 rounded-lg border transition-all duration-200 select-none ${
                      editingFrameId === frame._id
                        ? "border-neutral-700 shadow-md"
                        : draggedIndex === index
                        ? "opacity-40 border-dashed border-neutral-600 cursor-grabbing"
                        : "border-neutral-800 hover:border-neutral-700 cursor-grab"
                    }`}
                  >
                    {/* Drag indicator icon */}
                    <div className="flex items-center text-neutral-600 px-1" aria-hidden="true">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9h.01M8 15h.01M16 9h.01M16 15h.01" />
                      </svg>
                    </div>

                    <div className="relative w-28 aspect-[4/5] flex-shrink-0 bg-neutral-950 rounded-md overflow-hidden border border-neutral-800 pointer-events-none">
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
                        {editingFrameId === frame._id ? (
                          <div className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">
                            Frame {String(index + 1).padStart(2, "0")} &bull; Editing
                          </div>
                        ) : (
                          <div className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">
                            Frame {String(index + 1).padStart(2, "0")} &bull; {frame.category}
                          </div>
                        )}
                        
                        <div className="flex items-center gap-3">
                          {editingFrameId === frame._id ? (
                            <>
                              <button
                                onClick={() => handleSaveFrameEdit(frame._id)}
                                className="px-2.5 py-1 bg-green-600 hover:bg-green-500 text-white text-xs font-semibold rounded transition"
                                type="button"
                              >
                                Save
                              </button>
                              <button
                                onClick={() => setEditingFrameId(null)}
                                className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs font-semibold rounded transition"
                                type="button"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingFrameId(frame._id);
                                  setEditFrameTitle(frame.title);
                                  setEditFrameCategory(frame.category);
                                  setEditFrameFormat(frame.format);
                                  setEditFrameNote(frame.note);
                                }}
                                className="text-neutral-400 hover:text-white text-sm font-medium transition"
                                type="button"
                              >
                                Edit
                              </button>
                              {/* Reordering Up/Down controls */}
                              <div className="flex items-center bg-neutral-950 border border-neutral-800 rounded overflow-hidden">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleMoveUp(index);
                                  }}
                                  onDragStart={(e) => e.stopPropagation()}
                                  draggable={false}
                                  disabled={index === 0}
                                  type="button"
                                  className="p-1.5 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition"
                                  title="Move up"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                  </svg>
                                </button>
                                <div className="w-[1px] h-4 bg-neutral-800" />
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleMoveDown(index);
                                  }}
                                  onDragStart={(e) => e.stopPropagation()}
                                  draggable={false}
                                  disabled={index === localFrames.length - 1}
                                  type="button"
                                  className="p-1.5 text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 transition"
                                  title="Move down"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              </div>

                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteFrame(frame._id);
                                }}
                                onDragStart={(e) => e.stopPropagation()}
                                draggable={false}
                                className="text-red-400 hover:text-red-300 text-sm font-medium transition"
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                      
                      {editingFrameId === frame._id ? (
                        <div className="space-y-3 mt-2 text-xs">
                          <div>
                            <label className="block text-[10px] font-medium text-neutral-400 mb-0.5 uppercase tracking-wider">Title</label>
                            <input
                              type="text"
                              value={editFrameTitle}
                              onChange={(e) => setEditFrameTitle(e.target.value)}
                              className="w-full bg-neutral-950 border border-neutral-800 rounded p-1.5 text-xs text-white focus:border-neutral-600 focus:outline-none"
                              required
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] font-medium text-neutral-400 mb-0.5 uppercase tracking-wider">Category</label>
                              <input
                                type="text"
                                value={editFrameCategory}
                                onChange={(e) => setEditFrameCategory(e.target.value)}
                                className="w-full bg-neutral-950 border border-neutral-800 rounded p-1.5 text-xs text-white focus:border-neutral-600 focus:outline-none"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-medium text-neutral-400 mb-0.5 uppercase tracking-wider">Format</label>
                              <input
                                type="text"
                                value={editFrameFormat}
                                onChange={(e) => setEditFrameFormat(e.target.value)}
                                className="w-full bg-neutral-950 border border-neutral-800 rounded p-1.5 text-xs text-white focus:border-neutral-600 focus:outline-none"
                                required
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-[10px] font-medium text-neutral-400 mb-0.5 uppercase tracking-wider">Note (Description)</label>
                            <textarea
                              value={editFrameNote}
                              onChange={(e) => setEditFrameNote(e.target.value)}
                              rows={2}
                              className="w-full bg-neutral-950 border border-neutral-800 rounded p-1.5 text-xs text-white focus:border-neutral-600 focus:outline-none resize-none font-sans"
                              required
                            />
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className="text-xl font-bold mb-1">{frame.title}</h3>
                          <p className="text-neutral-400 text-sm mb-3">{frame.note}</p>
                          <div className="inline-block px-2 py-1 bg-neutral-950 border border-neutral-800 rounded text-xs text-neutral-300">
                            {frame.format}
                          </div>
                        </>
                      )}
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

      {/* Floating Save/Discard Action Bar */}
      {isDirty && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-neutral-900 border border-neutral-800 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-6 z-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white">Unsaved Changes</span>
            <span className="text-xs text-neutral-400">You rearranged the campaign frames.</span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleDiscardChanges}
              className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-sm font-medium transition"
            >
              Discard
            </button>
            <button
              onClick={handleSaveChanges}
              disabled={isSaving}
              className="px-4 py-2 rounded-lg bg-white hover:bg-neutral-200 text-black text-sm font-semibold transition disabled:opacity-50"
            >
              {isSaving ? "Saving..." : "Save Order"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

