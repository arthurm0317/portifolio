"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const frames = [
  "/card_hover/frame_1.svg",
  "/card_hover/frame_2.svg",
  "/card_hover/frame_3.svg",
  "/card_hover/frame_4.svg",
  "/card_hover/frame_5.svg",
];

const liftDuration = 350;
const frameDuration = 170;
const frameFadeDuration = 0.32;

interface props {
  title?: string;
  imagePath?: string;
  description?: string;
  url?: string;
}

export default function KintsugiCard({ title, imagePath, description, url }: props) {
  const [hovered, setHovered] = useState(false);
  const [lifted, setLifted] = useState(false);
  const [frame, setFrame] = useState(-1);
  const frameRef = useRef(-1);

  useEffect(() => {
    const currentFrame = frameRef.current;
    const sequence = hovered
      ? frames.map((_, index) => index).filter((nextFrame) => nextFrame > currentFrame)
      : frames
        .map((_, index) => index)
        .filter((nextFrame) => nextFrame <= currentFrame)
        .reverse()
        .concat(-1);

    if (sequence.length === 0) {
      return;
    }

    const timeouts = sequence.map((nextFrame, index) => {
      const frameDelay = (hovered ? liftDuration : 0) + index * frameDuration;

      return setTimeout(() => {
        frameRef.current = nextFrame;
        setFrame(nextFrame);
      }, frameDelay);
    });

    if (!hovered) {
      timeouts.push(
        setTimeout(() => {
          setLifted(false);
        }, sequence.length * frameDuration),
      );
    }

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [hovered]);

  return (
    <div
      className="
        relative
        w-[420px]
        h-[250px]
      "
    >
      <a href={url} target="_blank" rel="noopener noreferrer">
      <motion.div
        className="
        absolute
        bottom-0
        left-0
        w-full
        h-[250px]
        overflow-hidden
        rounded-3xl
        bg-[var(--foreground)]
        p-10
      "
        animate={{
          height: lifted ? 300 : 250,
        }}
        transition={{
          duration: liftDuration / 1000,
          ease: [0.22, 1, 0.36, 1],
        }}
        onMouseEnter={() => {
          setLifted(true);
          setHovered(true);
        }}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Hover layer */}
        <div className="absolute inset-0 z-0 pointer-events-none">

          {frames.map((frameSrc, index) => (
            <motion.img
              key={frameSrc}
              src={frameSrc}
              alt=""
              className="absolute inset-0 h-full w-full object-cover p-[2px] will-change-opacity"
              animate={{
                opacity: frame === index ? 1 : 0,
                scale: frame === index ? 1 : 1.006,
              }}
              transition={{
                opacity: {
                  duration: frameFadeDuration,
                  ease: [0.45, 0, 0.2, 1],
                },
                scale: {
                  duration: frameFadeDuration,
                  ease: [0.45, 0, 0.2, 1],
                },
              }}
            />
          ))}

        </div>
        {imagePath && (
          <div className="absolute inset-0 z-[1] pointer-events-none">
            <motion.img
              src={imagePath}
              alt={title}
              className="absolute inset-0 h-full w-full object-cover brightness-75 justify-self-center "
              initial={{ opacity: 0 }}
              animate={{
                opacity: hovered ? 0.3 : 0,
                scale: hovered ? 1.03 : 1,
              }}
              transition={{
                duration: 0.65,
                ease: hovered ? "easeInOut" : "easeOut",
              }}
            />
            <motion.div
              className="absolute inset-0 bg-black"
              initial={{ opacity: 0 }}
              animate={{
                opacity: hovered ? 0.3 : 0,
              }}
              transition={{
                duration: 0.65,
                ease: hovered ? "easeInOut" : "easeOut",
              }}
            />
          </div>
        )}

        <motion.div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at center, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.36) 32%, rgba(0, 0, 0, 0) 68%)",
          }}
          initial={{
            opacity: 0,
            scale: 0.55,
          }}
          animate={{
            opacity: hovered ? 1 : 0,
            scale: hovered ? 1.25 : 0.55,
          }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
        />

        {/* Conteúdo */}
        <div className="relative z-10">
          <motion.h2 className="text-4xl text-white"
            animate={{
              marginTop: hovered ? -20 : 0,
              fontSize: hovered ? "1rem" : "2rem",
              opacity: hovered ? 0.8 : 1,
            }}
            transition={{
              ease: hovered ? 'easeInOut' : 'easeOut',
              duration: 0.5,
            }}
          >
            {title}
          </motion.h2>

          <motion.p className="text-white/70 mt-4"
            animate={{
              marginTop: hovered ? 0 : 5,
              fontSize: hovered ? "0.7rem" : "1rem",
              opacity: hovered ? 0.8 : 1,

            }}
            transition={{
              ease: hovered ? 'easeInOut' : 'easeOut',
              duration: 0.5,
            }}>
            {description}
          </motion.p>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: hovered ? 1 : 0,
            y: hovered ? 0 : 10,
          }}
          transition={{
            duration: 0.5,
            ease: hovered ? 'easeInOut' : 'easeOut',
          }}
          className="absolute bottom-6 right-6 z-20"
        >
          <ExternalLink color="gray" />
        </motion.div>
      </motion.div>
      </a>

    </div>
  );
}
