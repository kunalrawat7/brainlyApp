import { ShareIcon } from "../icons/ShareIcon";

// @ts-ignore
const getYouTubeEmbedLink = (url) => {
    const videoIdMatch = url.match(/v=([^&]+)/);
    if (videoIdMatch && videoIdMatch[1]) {
      return `https://www.youtube.com/embed/${videoIdMatch[1]}`;
    }
    return url; // Return original URL if it doesn't match expected pattern
  };

interface CardProps {
    title: string;
    link: string;
    type: "twitter" | "youtube";
}

export function Card({title, link, type}: CardProps){
    return <div className="p-8 bg-white rounded-md border-gray-200 max-w-72 border min-h-48 min-w-72">
        <div className="flex justify-between">
            <div className="flex items-center text-md">
                <div className="pr-2 text-gray-500">
                <ShareIcon/>
                </div>
                {title}
            </div>
            <div className="flex items-center">
                <div className="pr-2 text-gray-500">
                <a href={link} target="_blank">
                <ShareIcon/>
                </a>
                </div>
                <div className="text-gray-500">
                <ShareIcon/>
                </div>
            </div>
        </div>

        <div className="pt-4">
        {/* You can embed youtube video by selecting the share option present below the video. */}
        {type === "youtube" && (<iframe className="w-full" src={getYouTubeEmbedLink(link)} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>)}

        {type === "twitter" && <blockquote className="twitter-tweet"><a href={link.replace("x","twitter")}></a> </blockquote>}
        </div>
    </div>
}