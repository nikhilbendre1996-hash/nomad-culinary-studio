"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { SignOutButton, useUser } from "@clerk/nextjs";
import { Doc, Id } from "@/convex/_generated/dataModel";
import imageCompression from "browser-image-compression";

interface ShowcaseItem {
  _id: Id<"showcaseItems">;
  _creationTime: number;
  title: string;
  serviceId: Id<"showcaseServices">;
  note: string;
  imageId: Id<"_storage">;
  order: number;
  imageUrl: string | null;
}

export default function AdminDashboard() {
  const { user } = useUser();
  const campaigns = useQuery(api.campaigns.list, {});
  const createCampaign = useMutation(api.campaigns.create);
  const deleteCampaign = useMutation(api.campaigns.remove);

  const contacts = useQuery(api.contacts.list, {});
  const deleteContact = useMutation(api.contacts.remove);

  // Showcase API hooks
  const services = useQuery(api.showcase.listServices, {});
  const showcaseItems = useQuery(api.showcase.listItems, {});
  const updateService = useMutation(api.showcase.updateService);
  const createShowcaseItem = useMutation(api.showcase.createItem);
  const deleteShowcaseItem = useMutation(api.showcase.removeItem);
  const updateShowcaseItem = useMutation(api.showcase.updateItem);
  const reorderShowcaseItems = useMutation(api.showcase.reorderItems);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);

  const [newTitle, setNewTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [activeTab, setActiveTab] = useState<"campaigns" | "contacts" | "showcase">("campaigns");

  // Showcase admin state
  const [selectedServiceId, setSelectedServiceId] = useState<Id<"showcaseServices"> | null>(null);
  const [editNote, setEditNote] = useState("");
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [isSavingNote, setIsSavingNote] = useState(false);

  // Showcase item form state
  const [itemTitle, setItemTitle] = useState("");
  const [itemNote, setItemNote] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Showcase item editing state
  const [editingItemId, setEditingItemId] = useState<Id<"showcaseItems"> | null>(null);
  const [editItemTitle, setEditItemTitle] = useState("");
  const [editItemNote, setEditItemNote] = useState("");

  // Showcase item reordering state
  const [localItems, setLocalItems] = useState<ShowcaseItem[]>([]);
  const [isItemsDirty, setIsItemsDirty] = useState(false);
  const [isSavingItemsOrder, setIsSavingItemsOrder] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  // Auto-select first service when loaded
  useEffect(() => {
    if (services && services.length > 0 && !selectedServiceId) {
      setSelectedServiceId(services[0]._id);
    }
  }, [services, selectedServiceId]);

  // Sync editNote when selected service changes
  const selectedService = services?.find((s) => s._id === selectedServiceId);
  useEffect(() => {
    if (selectedService) {
      setEditNote(selectedService.note);
      setIsEditingNote(false);
    }
  }, [selectedServiceId, selectedService]);

  // Sync local items for selected service when items change from server
  useEffect(() => {
    if (showcaseItems && selectedServiceId) {
      const filtered = showcaseItems.filter((item) => item.serviceId === selectedServiceId);
      if (!isItemsDirty) {
        setLocalItems(filtered);
      }
    }
  }, [showcaseItems, selectedServiceId, isItemsDirty]);

  const handleUpdateServiceNote = async () => {
    if (!selectedServiceId) return;
    setIsSavingNote(true);
    try {
      await updateService({ id: selectedServiceId, note: editNote });
      setIsEditingNote(false);
    } catch (err) {
      console.error(err);
      alert("Failed to update description");
    } finally {
      setIsSavingNote(false);
    }
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    e.dataTransfer.effectAllowed = "move";
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const updated = [...localItems];
    const draggedItem = updated[draggedIndex];
    updated.splice(draggedIndex, 1);
    updated.splice(index, 0, draggedItem);

    setDraggedIndex(index);
    setLocalItems(updated);
    setIsItemsDirty(true);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const updated = [...localItems];
    const temp = updated[index];
    updated[index] = updated[index - 1];
    updated[index - 1] = temp;
    setLocalItems(updated);
    setIsItemsDirty(true);
  };

  const handleMoveDown = (index: number) => {
    if (index === localItems.length - 1) return;
    const updated = [...localItems];
    const temp = updated[index];
    updated[index] = updated[index + 1];
    updated[index + 1] = temp;
    setLocalItems(updated);
    setIsItemsDirty(true);
  };

  const handleSaveItemsOrder = async () => {
    if (!selectedServiceId) return;
    setIsSavingItemsOrder(true);
    try {
      await reorderShowcaseItems({
        serviceId: selectedServiceId,
        orderedIds: localItems.map((item) => item._id),
      });
      setIsItemsDirty(false);
    } catch (err) {
      console.error(err);
      alert("Failed to save reorder");
    } finally {
      setIsSavingItemsOrder(false);
    }
  };

  const handleDiscardItemsOrder = () => {
    if (showcaseItems && selectedServiceId) {
      const filtered = showcaseItems.filter((item) => item.serviceId === selectedServiceId);
      setLocalItems(filtered);
      setIsItemsDirty(false);
    }
  };

  const handleDeleteShowcaseItem = async (id: Id<"showcaseItems">) => {
    if (isItemsDirty) {
      if (!confirm("You have unsaved order changes. Deleting this image will discard those unsaved changes. Proceed?")) {
        return;
      }
    }
    if (confirm("Are you sure you want to delete this image from the showcase?")) {
      await deleteShowcaseItem({ id });
      setIsItemsDirty(false);
    }
  };

  const handleSaveItemEdit = async (id: Id<"showcaseItems">) => {
    try {
      await updateShowcaseItem({
        id,
        title: editItemTitle,
        note: editItemNote,
      });
      setEditingItemId(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update item metadata. See console.");
    }
  };

  const handleAddShowcaseItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedServiceId) return;
    if (isItemsDirty) {
      alert("Please save or discard your order changes before adding a new image.");
      return;
    }
    if (!selectedFile) {
      alert("Please select an image file.");
      return;
    }

    setIsUploading(true);
    try {
      let fileToUpload = selectedFile;
      if (selectedFile.type !== "image/gif") {
        const options = {
          maxSizeMB: 1,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
        };
        try {
          fileToUpload = await imageCompression(selectedFile, options);
        } catch (err) {
          console.warn("Compression failed, uploading original:", err);
        }
      }

      const postUrl = await generateUploadUrl();
      const result = await fetch(postUrl, {
        method: "POST",
        headers: { "Content-Type": fileToUpload.type },
        body: fileToUpload,
      });

      if (!result.ok) {
        throw new Error("Failed to upload image data to storage");
      }

      const { storageId } = await result.json();

      await createShowcaseItem({
        title: itemTitle,
        note: itemNote,
        serviceId: selectedServiceId,
        imageId: storageId,
        order: localItems.length + 1,
      });

      setItemTitle("");
      setItemNote("");
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error(err);
      alert("Failed to upload image. See console.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setIsCreating(true);
    try {
      await createCampaign({
        title: newTitle,
        order: (campaigns?.length || 0) + 1,
        isActive: false,
      });
      setNewTitle("");
    } finally {
      setIsCreating(false);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-8 pb-6 border-b border-neutral-800">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-neutral-400 mt-1">Logged in as {user?.primaryEmailAddress?.emailAddress}</p>
          </div>
          <SignOutButton>
            <button className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 rounded-md transition text-sm">
              Sign Out
            </button>
          </SignOutButton>
        </header>

        {/* Tab Switcher */}
        <div className="flex gap-6 mb-8 border-b border-neutral-900 pb-px">
          <button
            onClick={() => setActiveTab("campaigns")}
            className={`pb-4 px-1 text-sm font-semibold tracking-wide transition relative ${
              activeTab === "campaigns"
                ? "text-white font-bold"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            Campaigns
            {activeTab === "campaigns" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("showcase")}
            className={`pb-4 px-1 text-sm font-semibold tracking-wide transition relative ${
              activeTab === "showcase"
                ? "text-white font-bold"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            Showcase Gallery
            {activeTab === "showcase" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("contacts")}
            className={`pb-4 px-1 text-sm font-semibold tracking-wide transition relative flex items-center ${
              activeTab === "contacts"
                ? "text-white font-bold"
                : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            Contact Messages
            {contacts && contacts.length > 0 && (
              <span className="ml-2 bg-neutral-800 text-neutral-400 text-xs px-2 py-0.5 rounded-full">
                {contacts.length}
              </span>
            )}
            {activeTab === "contacts" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white" />
            )}
          </button>
        </div>

        <main>
          {activeTab === "campaigns" && (
            <>
              <section className="mb-12">
                <h2 className="text-xl font-semibold mb-6">Create Campaign</h2>
                <form onSubmit={handleCreate} className="flex gap-4">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Campaign Title (e.g., House Pour)"
                    className="flex-1 bg-neutral-900 border border-neutral-800 rounded-md px-4 py-2 text-neutral-100 focus:outline-none focus:border-neutral-600"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isCreating}
                    className="px-6 py-2 bg-white text-black font-semibold rounded-md hover:bg-neutral-200 transition disabled:opacity-50"
                  >
                    {isCreating ? "Creating..." : "Create"}
                  </button>
                </form>
              </section>

              <section>
                <h2 className="text-xl font-semibold mb-6">Your Campaigns</h2>
                {campaigns === undefined ? (
                  <p className="text-neutral-500">Loading campaigns...</p>
                ) : campaigns.length === 0 ? (
                  <p className="text-neutral-500">No campaigns found. Create one above.</p>
                ) : (
                  <div className="grid gap-4">
                    {campaigns.map((campaign) => (
                      <div
                        key={campaign._id}
                        className="flex items-center justify-between bg-neutral-900 p-4 rounded-md border border-neutral-800"
                      >
                        <div>
                          <h3 className="font-medium text-lg flex items-center gap-3">
                            {campaign.title}
                            {campaign.isActive ? (
                              <span className="text-xs bg-green-900/30 text-green-400 px-2 py-0.5 rounded-full border border-green-800/50">Active</span>
                            ) : (
                              <span className="text-xs bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded-full">Draft</span>
                            )}
                          </h3>
                        </div>
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/admin/campaigns/${campaign._id}`}
                            className="px-4 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-md text-sm transition"
                          >
                            Edit / Manage Frames
                          </Link>
                          <button
                            onClick={() => {
                              if (confirm("Are you sure? This will delete the campaign and all its frames.")) {
                                deleteCampaign({ id: campaign._id });
                              }
                            }}
                            className="px-4 py-1.5 text-red-400 hover:bg-red-950 rounded-md text-sm transition"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}

          {activeTab === "showcase" && (
            <div className="space-y-8">
              {/* Service Selection Row */}
              <section className="bg-neutral-900 p-6 rounded-md border border-neutral-800">
                <h2 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider mb-4">Select Service Section</h2>
                <div className="flex flex-wrap gap-2">
                  {services === undefined ? (
                    <p className="text-neutral-500 text-sm">Loading services...</p>
                  ) : (
                    services.map((service) => (
                      <button
                        key={service._id}
                        onClick={() => setSelectedServiceId(service._id)}
                        className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-wider transition ${
                          selectedServiceId === service._id
                            ? "bg-white text-black"
                            : "bg-neutral-800 text-neutral-400 hover:bg-neutral-700 hover:text-white"
                        }`}
                      >
                        {service.name}
                      </button>
                    ))
                  )}
                </div>

                {selectedService && (
                  <div className="mt-6 pt-6 border-t border-neutral-800">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-sm font-semibold text-neutral-400 uppercase tracking-wider">Service Section Description</h3>
                      {!isEditingNote ? (
                        <button
                          onClick={() => setIsEditingNote(true)}
                          className="text-xs text-neutral-400 hover:text-white underline font-medium"
                        >
                          Edit Description
                        </button>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={handleUpdateServiceNote}
                            disabled={isSavingNote}
                            className="text-xs text-green-400 hover:text-green-300 font-semibold"
                          >
                            {isSavingNote ? "Saving..." : "Save"}
                          </button>
                          <button
                            onClick={() => {
                              setEditNote(selectedService.note);
                              setIsEditingNote(false);
                            }}
                            disabled={isSavingNote}
                            className="text-xs text-neutral-500 hover:text-neutral-400 font-semibold"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>

                    {isEditingNote ? (
                      <textarea
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        rows={3}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-neutral-600 font-sans"
                        placeholder="Service description..."
                      />
                    ) : (
                      <p className="text-neutral-300 text-sm italic font-sans">
                        &ldquo;{selectedService.note}&rdquo;
                      </p>
                    )}
                  </div>
                )}
              </section>

              {/* Showcase items list and upload form */}
              {selectedServiceId && (
                <div className="grid md:grid-cols-[1fr_300px] gap-8">
                  {/* Left: Showcase Items list */}
                  <section>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-semibold">Images ({localItems.length})</h2>
                      {isItemsDirty && (
                        <div className="flex gap-2">
                          <button
                            onClick={handleSaveItemsOrder}
                            disabled={isSavingItemsOrder}
                            className="px-3 py-1 bg-green-600 hover:bg-green-500 text-white rounded text-xs font-semibold transition"
                          >
                            {isSavingItemsOrder ? "Saving..." : "Save Order"}
                          </button>
                          <button
                            onClick={handleDiscardItemsOrder}
                            disabled={isSavingItemsOrder}
                            className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 rounded text-xs font-semibold transition"
                          >
                            Discard
                          </button>
                        </div>
                      )}
                    </div>

                    {showcaseItems === undefined ? (
                      <p className="text-neutral-500 text-sm">Loading images...</p>
                    ) : localItems.length === 0 ? (
                      <div className="bg-neutral-900 border border-dashed border-neutral-800 rounded-md p-8 text-center text-neutral-500 text-sm">
                        No images in this section yet. Upload one on the right.
                      </div>
                    ) : (
                      <div className="grid gap-4">
                        {localItems.map((item, index) => (
                          <div
                            key={item._id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDragEnd={handleDragEnd}
                            className="flex items-center gap-4 bg-neutral-900 p-4 rounded-md border border-neutral-800 cursor-move hover:border-neutral-700 transition"
                          >
                            {/* Drag handle icon */}
                            <div className="text-neutral-600 flex flex-col gap-0.5">
                              <span className="block w-4 h-0.5 bg-current" />
                              <span className="block w-4 h-0.5 bg-current" />
                              <span className="block w-4 h-0.5 bg-current" />
                            </div>

                            {/* Image Thumbnail */}
                            {item.imageUrl && (
                              <div className="relative w-16 h-16 bg-neutral-950 border border-neutral-800 rounded overflow-hidden flex-shrink-0">
                                <Image
                                  src={item.imageUrl}
                                  alt={item.title}
                                  fill
                                  sizes="64px"
                                  className="object-cover"
                                />
                              </div>
                            )}

                            {/* Details */}
                            {editingItemId === item._id ? (
                              <div className="flex-1 space-y-2">
                                <input
                                  type="text"
                                  value={editItemTitle}
                                  onChange={(e) => setEditItemTitle(e.target.value)}
                                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-2 py-1 text-xs text-neutral-200 focus:outline-none focus:border-neutral-600 font-sans"
                                  required
                                />
                                <textarea
                                  value={editItemNote}
                                  onChange={(e) => setEditItemNote(e.target.value)}
                                  rows={2}
                                  className="w-full bg-neutral-950 border border-neutral-800 rounded px-2 py-1 text-xs text-neutral-200 focus:outline-none focus:border-neutral-600 font-sans resize-none"
                                />
                              </div>
                            ) : (
                              <div className="flex-1 min-w-0">
                                <h4 className="font-semibold text-sm truncate">{item.title || "Untitled"}</h4>
                                <p className="text-neutral-400 text-xs truncate mt-0.5">{item.note || "No description note"}</p>
                              </div>
                            )}

                            {/* Reorder, Edit, Save, Cancel & Delete actions */}
                            <div className="flex items-center gap-1 text-xs">
                              {editingItemId === item._id ? (
                                <>
                                  <button
                                    onClick={() => handleSaveItemEdit(item._id)}
                                    className="px-2.5 py-1 bg-green-600 hover:bg-green-500 text-white rounded font-medium transition"
                                    type="button"
                                  >
                                    Save
                                  </button>
                                  <button
                                    onClick={() => setEditingItemId(null)}
                                    className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 rounded font-medium transition"
                                    type="button"
                                  >
                                    Cancel
                                  </button>
                                </>
                              ) : (
                                <>
                                  <button
                                    onClick={() => {
                                      setEditingItemId(item._id);
                                      setEditItemTitle(item.title);
                                      setEditItemNote(item.note);
                                    }}
                                    className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded font-medium transition"
                                    type="button"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    onClick={() => handleMoveUp(index)}
                                    disabled={index === 0}
                                    className="p-1 hover:bg-neutral-800 rounded disabled:opacity-30 text-neutral-400 font-bold"
                                    title="Move Up"
                                    type="button"
                                  >
                                    &uarr;
                                  </button>
                                  <button
                                    onClick={() => handleMoveDown(index)}
                                    disabled={index === localItems.length - 1}
                                    className="p-1 hover:bg-neutral-800 rounded disabled:opacity-30 text-neutral-400 font-bold"
                                    title="Move Down"
                                    type="button"
                                  >
                                    &darr;
                                  </button>
                                  <button
                                    onClick={() => handleDeleteShowcaseItem(item._id)}
                                    className="ml-2 px-2.5 py-1 text-red-400 hover:bg-red-950/40 rounded border border-red-950 transition"
                                    type="button"
                                  >
                                    Delete
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>

                  {/* Right: Upload form */}
                  <section className="bg-neutral-900 p-6 rounded-md border border-neutral-800 h-fit space-y-4">
                    <h3 className="text-lg font-semibold">Upload Image</h3>
                    <form onSubmit={handleAddShowcaseItem} className="space-y-4">
                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider">Image File</label>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                          accept="image/*"
                          className="w-full text-xs text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-white file:text-black hover:file:bg-neutral-200 file:cursor-pointer"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider">Title</label>
                        <input
                          type="text"
                          value={itemTitle}
                          onChange={(e) => setItemTitle(e.target.value)}
                          placeholder="e.g. Cocktail Detail"
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-neutral-600"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider">Note / Description</label>
                        <textarea
                          value={itemNote}
                          onChange={(e) => setItemNote(e.target.value)}
                          placeholder="e.g. Macro-level liquid and ice textures..."
                          rows={3}
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-sm text-neutral-200 focus:outline-none focus:border-neutral-600 font-sans"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isUploading}
                        className="w-full py-2 bg-white text-black font-semibold rounded-md hover:bg-neutral-200 transition disabled:opacity-50 text-sm"
                      >
                        {isUploading ? "Uploading..." : "Add to Showcase"}
                      </button>
                    </form>
                  </section>
                </div>
              )}
            </div>
          )}

          {activeTab === "contacts" && (
            <section>
              <h2 className="text-xl font-semibold mb-6">Received Briefs / Contact Inquiries</h2>
              {contacts === undefined ? (
                <p className="text-neutral-500">Loading inquiries...</p>
              ) : contacts.length === 0 ? (
                <p className="text-neutral-500">No inquiry briefs received yet.</p>
              ) : (
                <div className="grid gap-6">
                  {contacts.map((contact: Doc<"contacts">) => (
                    <div
                      key={contact._id}
                      className="bg-neutral-900 p-6 rounded-md border border-neutral-800 space-y-4"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-bold text-neutral-100">{contact.name}</h3>
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-sm text-neutral-400 hover:text-white transition underline"
                          >
                            {contact.email}
                          </a>
                        </div>
                        <div className="flex items-center gap-4 text-right">
                          <span className="text-xs text-neutral-500 font-mono">
                            {formatDate(contact.createdAt)}
                          </span>
                          <button
                            onClick={() => {
                              if (confirm("Are you sure you want to delete this inquiry?")) {
                                deleteContact({ id: contact._id });
                              }
                            }}
                            className="text-xs text-red-400 hover:text-red-300 font-mono border border-red-950 bg-red-950/20 px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <div className="text-sm text-neutral-300 bg-neutral-950/60 p-4 border border-neutral-800 rounded whitespace-pre-wrap font-sans">
                        {contact.message}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
