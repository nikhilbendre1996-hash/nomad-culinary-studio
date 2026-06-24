"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useState } from "react";
import Link from "next/link";
import { SignOutButton, useUser } from "@clerk/nextjs";
import { Doc } from "@/convex/_generated/dataModel";

export default function AdminDashboard() {
  const { user } = useUser();
  const campaigns = useQuery(api.campaigns.list, {});
  const createCampaign = useMutation(api.campaigns.create);
  const deleteCampaign = useMutation(api.campaigns.remove);

  const contacts = useQuery(api.contacts.list, {});
  const deleteContact = useMutation(api.contacts.remove);

  const [newTitle, setNewTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [activeTab, setActiveTab] = useState<"campaigns" | "contacts">("campaigns");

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
          {activeTab === "campaigns" ? (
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
          ) : (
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
