"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import MobileCampaignScroll from "./MobileCampaignScroll";

export default function MobileCampaignsSection() {
  // Fetch active campaigns
  const campaigns = useQuery(api.campaigns.list, { onlyActive: true });
  
  if (campaigns === undefined) {
    return <div className="h-[50vh] bg-black flex items-center justify-center text-white font-sans text-xs uppercase tracking-widest">Loading campaigns...</div>;
  }

  if (campaigns.length === 0) {
    return null; // Return null if no active campaigns
  }

  // Limit to top 3 campaigns for the homepage
  const topCampaigns = campaigns.slice(0, 3);

  return (
    <>
      {topCampaigns.map((campaign, index) => (
        <MobileCampaignWithFrames key={campaign._id} campaign={campaign} index={index} />
      ))}
      <div className="flex justify-center items-center py-20 bg-[#060606] border-b border-white/5">
        <a 
          href="/showcase" 
          className="group flex items-center gap-4 text-white hover:text-[#f3ede4] transition-colors"
        >
          <span className="font-sans uppercase tracking-[0.2em] text-xs font-semibold">View Full Showcase</span>
          <span className="w-10 h-[1px] bg-white/30 group-hover:bg-white group-hover:w-14 transition-all duration-300"></span>
        </a>
      </div>
    </>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function MobileCampaignWithFrames({ campaign, index }: { campaign: any; index: number }) {
  const frames = useQuery(api.frames.list, { campaignId: campaign._id });

  if (frames === undefined) return null;

  return <MobileCampaignScroll campaign={{ ...campaign, frames }} index={index} />;
}
