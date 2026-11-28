import { type Monster } from "@utils/monsters";
import { type Game } from "@utils/games";
import { type FC, useState, type MouseEvent } from "react";
import { type Favourite } from "./pages/Favourites";

import styles from "@styles/FavouriteButton.module.css";
import { BsStar, BsStarFill } from "react-icons/bs";

interface FavouriteButtonProps {
    monster: Monster;
    game: Game;
}

export const FavouriteButton: FC<FavouriteButtonProps> = ({ monster, game }: FavouriteButtonProps) => {
    const [favourites, setFavourites] = useState<Favourite[]>(() => JSON.parse(localStorage.getItem("favourites") ?? "[]"));

    const isCurrentMonster = ([id, savedGame]: Favourite) => id === monster.id && savedGame === game;

    const toggleFavourite = (event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();

        const current: Favourite[] = JSON.parse(localStorage.getItem("favourites") ?? "[]");
        const exists = current.some(isCurrentMonster);

        const updated: Favourite[] = exists ? current.filter((favourite) => !isCurrentMonster(favourite)) : [...current, [monster.id, game]];

        localStorage.setItem("favourites", JSON.stringify(updated));
        setFavourites(updated);
    };

    return (
        <button className={styles.button} onClick={toggleFavourite}>
            {favourites.some(isCurrentMonster) ? <BsStarFill className="icon star" /> : <BsStar className="icon star" />}
        </button>
    );
};
