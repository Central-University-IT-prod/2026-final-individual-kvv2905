import { getPlayerAvatarSrc, type PlayerAvatarData } from "../model";

type PlayerAvatarSize = "sm" | "md" | "lg";

interface PlayerAvatarProps extends PlayerAvatarData {
  alt: string;
  size?: PlayerAvatarSize;
  className?: string;
}

export function PlayerAvatar({
  avatarId,
  customAvatarDataUrl,
  alt,
  size = "md",
  className
}: PlayerAvatarProps) {
  const sizeClassName = `player-avatar--${size}`;
  const rootClassName = className
    ? `player-avatar ${sizeClassName} ${className}`
    : `player-avatar ${sizeClassName}`;

  return (
    <img
      className={rootClassName}
      src={getPlayerAvatarSrc({ avatarId, customAvatarDataUrl })}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
