import { type Game } from "./games";
import { capitalise } from "./helper";
import { useLocation } from "react-router";

export type OtherTab = "About" | "Settings";
export type Tab = "Favourites" | Game | OtherTab;

export const gameTabs: Game[] = ["Wilds", "Rise/Sunbreak", "World/Iceborne", "MHGU", "MH4U"];
export const otherTabs: OtherTab[] = ["About", "Settings"];
export const allTabs: Tab[] = ["Favourites", ...gameTabs, ...otherTabs];

export const getTabSlug = (tab: Tab | "404") => tab.split("/")[0].toLowerCase();
export const getTabDisplayMobile = (tab: Tab | "404") => {
    switch (tab.toUpperCase()) {
        case "MHGU":
        case "MH4U":
            return tab.toUpperCase();

        default:
            return capitalise(getTabSlug(tab));
    }
};

export const useCurrentTab = (): Tab | "404" => {
    const { pathname } = useLocation();
    const slug = pathname.split("/")[1];

    return allTabs.find((tab) => getTabSlug(tab) === slug) ?? "404";
};
