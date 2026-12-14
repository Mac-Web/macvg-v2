"use client";

import type { User } from "@/generated/prisma/client";
import type { GameType } from "@/types/Game";
import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { favoriteGame } from "@/app/game/[id]/actions";
import Report from "../modals/report";
import Image from "next/image";
import Modal from "@/components/ui/modal";

const toolbarIconStyles =
  "w-5 duration-300 cursor-pointer invert dark:invert-0 hover:scale-120";

interface GameFrameProps {
  game: GameType;
  favoritedData?: boolean;
  user?: User;
}

function GameFrame({ game, favoritedData, user }: GameFrameProps) {
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [shareModalOpen, setShareModalOpen] = useState<boolean>(false);
  const [recents, setRecents] = useState<number[]>(() => {
    if (typeof window !== "undefined") {
      return JSON.parse(localStorage.getItem("macvg-recents")!) || [];
    } else {
      return [];
    }
  });
  const [favorites, setFavorites] = useState<number[]>(() => {
    if (typeof window !== "undefined") {
      return favoritedData === undefined
        ? JSON.parse(localStorage.getItem("macvg-favorites")!) || []
        : [favoritedData ? game.id : undefined];
    } else {
      return [favoritedData ? game.id : undefined];
    }
  });
  const [favorited, setFavorited] = useState<boolean>(favoritedData || false);
  const [reporting, setReporting] = useState<boolean>(false);
  const gameFrameRef = useRef<HTMLDivElement>(null);
  const gameIFrameRef = useRef<HTMLIFrameElement>(null);
  const gameActive = useRef<boolean>(false);

  useEffect(() => {
    const handleFullscreen = () => {
      if (!document.fullscreenElement) setIsFullscreen(false);
    };

    window.addEventListener("fullscreenchange", handleFullscreen);

    return () => {
      window.removeEventListener("fullscreenchange", handleFullscreen);
    };
  }, []);

  useEffect(() => {
    if (!gameFrameRef.current) return;

    const handleMouseEnter = () => {
      gameActive.current = true;
    };
    const handleMouseLeave = () => {
      gameActive.current = false;
    };
    const focusInterval = setInterval(() => {
      if (
        gameActive.current &&
        document.activeElement !== gameIFrameRef.current &&
        !reporting
      ) {
        if (gameIFrameRef.current) gameIFrameRef.current.focus();
      }
    }, 1000);

    gameFrameRef.current.addEventListener("mouseenter", handleMouseEnter);
    gameFrameRef.current.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (gameFrameRef.current) {
        gameFrameRef.current.removeEventListener(
          "mouseenter",
          handleMouseEnter,
        );
        gameFrameRef.current.removeEventListener(
          "mouseleave",
          handleMouseLeave,
        );
      }
      clearInterval(focusInterval);
    };
  }, [reporting]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      if (favoritedData === undefined) {
        localStorage.setItem("macvg-favorites", JSON.stringify(favorites));
      } else {
        favoriteGame(game.id, favorites.includes(game.id));
      }
    }
  }, [favorites]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("macvg-recents", JSON.stringify(recents));
    }
    //TODO: add actual account backend logic here
  }, [recents]);

  useEffect(() => {
    if (favoritedData === undefined) {
      const existingFavorites = JSON.parse(
        localStorage.getItem("macvg-favorites")!,
      );
      setFavorited(existingFavorites.includes(game.id));
    }
    setRecents([...recents.filter((recent) => recent !== game.id), game.id]);
  }, [game.id]);

  useEffect(() => {
    if (shareModalOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
  }, [shareModalOpen]);

  function handleShare() {
    setShareModalOpen(true);
    navigator.clipboard.writeText(window.location.href);
  }

  function handleFullscreen() {
    setIsFullscreen(!isFullscreen);
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      gameFrameRef.current?.requestFullscreen();
    }
  }

  return (
    <div
      className={`w-full flex flex-col justify-center mb-7 ${isFullscreen ? "" : "rounded-lg"} overflow-hidden`}
      ref={gameFrameRef}
    >
      <iframe
        className={`bg-zinc-100 dark:bg-zinc-900 m-0 p-0 w-full ${
          isFullscreen ? "h-[calc(100vh-45px)]" : "h-125"
        } border-0 m-0 p-0`}
        src={game.link}
        ref={gameIFrameRef}
        tabIndex={-1}
      ></iframe>
      <div className="bg-zinc-300 dark:bg-zinc-800 h-11 text-lg font-bold flex justify-between items-center px-7">
        <div className="text-black dark:text-white flex items-center gap-x-2">
          <Image
            src={game.link + game.thumb}
            alt="Game icon"
            width={40}
            height={40}
            className="bg-white rounded"
          />
          <h2>{game.name}</h2>
        </div>
        <div className="flex gap-x-7">
          <Image
            className={toolbarIconStyles}
            title="Favorite game"
            src={`/icons/game/star${favorited ? "red" : ""}.svg`}
            alt="Star icon"
            width={25}
            height={25}
            onClick={() => {
              if (favorited) {
                setFavorites(
                  favorites.filter((favorite) => favorite !== game.id),
                );
              } else {
                setFavorites([...favorites, game.id]);
              }
              setFavorited(!favorited);
            }}
          />
          <Image
            className={toolbarIconStyles}
            title="Share game"
            src="/icons/game/share.svg"
            alt="Share icon"
            width={25}
            height={25}
            onClick={handleShare}
          />
          {game.download && (
            <Image
              className={toolbarIconStyles}
              title="Download game"
              src="/icons/game/download.svg"
              alt="Downlaod icon"
              width={25}
              height={25}
              onClick={() =>
                window.open(
                  `https://macvg-games.github.io/zips/game${game.id}.zip`,
                  "_blank",
                )
              }
            />
          )}
          {/* TODO: add rating system */}
          <Image
            className={toolbarIconStyles}
            title="Report issues"
            src="/icons/game/flag.svg"
            alt="Report icon"
            width={25}
            height={25}
            onClick={() => setReporting(true)}
          />
          <Image
            className={toolbarIconStyles}
            title="Toggle fullscreen"
            src={`/icons/game/${isFullscreen ? "compress" : "expand"}.svg`}
            alt="Fullscreen icon"
            width={25}
            height={25}
            onClick={handleFullscreen}
          />
        </div>
      </div>
      <AnimatePresence>
        {shareModalOpen && (
          <Modal close={() => setShareModalOpen(false)}>
            <h2 className="text-black dark:text-white text-2xl text-center font-bold">
              Share Game
            </h2>
            <p className="text-zinc-700 dark:text-zinc-300">
              Link copied! Send the game link to anyone via email, social media,
              or more to share the fun and enjoy the fun together!
            </p>
          </Modal>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {reporting && (
          <Report
            close={() => setReporting(false)}
            type={0}
            context={{ gameId: game.id }}
            user={user}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default GameFrame;
