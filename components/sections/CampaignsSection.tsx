"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import CampaignScroll from "./CampaignScroll";

export default function CampaignsSection() {
  // Fetch active campaigns
  const campaigns = useQuery(api.campaigns.list, { onlyActive: true });
  // Currently, frames are fetched individually per campaign.
  // To avoid multiple queries, we could write a combined query, but for now we'll fetch frames for each.
  // Actually, wait, `useQuery` inside a loop or mapped array is not recommended in React because Hooks must be top-level.
  // So we should create a sub-component that fetches its own frames.
  
  if (campaigns === undefined) {
    return <div className="h-screen bg-black flex items-center justify-center text-white">Loading campaigns...</div>;
  }

  if (campaigns.length === 0) {
    return null; // Return null if no active campaigns
  }

  // Limit to top 3 campaigns for the homepage as requested
  const topCampaigns = campaigns.slice(0, 3);

  return (
    <>
      {topCampaigns.map((campaign, index) => (
        <CampaignWithFrames key={campaign._id} campaign={campaign} index={index} />
      ))}
      <div className="flex justify-center items-center py-24 bg-[#060606] border-b border-white/5">
        <a 
          href="/showcase" 
          className="group flex items-center gap-4 text-white hover:text-[#f3ede4] transition-colors"
        >
          <span className="font-sans uppercase tracking-[0.2em] text-sm font-semibold">View Full Showcase</span>
          <span className="w-12 h-[1px] bg-white/30 group-hover:bg-white group-hover:w-16 transition-all duration-300"></span>
        </a>
      </div>
    </>
  );
}

function CampaignWithFrames({ campaign, index }: { campaign: any; index: number }) {
  const frames = useQuery(api.frames.list, { campaignId: campaign._id });

  if (frames === undefined) return null;

  return <CampaignScroll campaign={{ ...campaign, frames }} index={index} />;
}
