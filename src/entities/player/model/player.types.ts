import robotAvatarSrc from "../../../assets/avatars/robot.svg";
import foxAvatarSrc from "../../../assets/avatars/fox.svg";
import owlAvatarSrc from "../../../assets/avatars/owl.svg";
import catAvatarSrc from "../../../assets/avatars/cat.svg";
import koalaAvatarSrc from "../../../assets/avatars/koala.svg";
import frogAvatarSrc from "../../../assets/avatars/frog.svg";

export type PlayerId = string;

export type PlayerBuzzKey = "KeyA" | "KeyL" | "Space";
export type BuiltInPlayerAvatarId = "robot" | "fox" | "owl" | "cat" | "koala" | "frog";
export type PlayerAvatarId = BuiltInPlayerAvatarId | "custom";

export interface PlayerAvatarData {
  avatarId: PlayerAvatarId;
  customAvatarDataUrl: string | null;
}

export interface PlayerDraft {
  name: string;
  buzzKey: PlayerBuzzKey;
  avatarId: PlayerAvatarId;
  customAvatarDataUrl: string | null;
}

export interface Player {
  id: PlayerId;
  name: string;
  buzzKey: PlayerBuzzKey;
  avatarId: PlayerAvatarId;
  customAvatarDataUrl: string | null;
  score: number;
}

export const PLAYER_NAME_MIN_LENGTH = 1;
export const PLAYER_NAME_MAX_LENGTH = 24;

export const PLAYER_BUZZ_KEY_OPTIONS: PlayerBuzzKey[] = ["KeyA", "KeyL", "Space"];

export const PLAYER_BUZZ_KEY_LABELS: Record<PlayerBuzzKey, string> = {
  KeyA: "A",
  KeyL: "L",
  Space: "Space"
};

export const DEFAULT_SETUP_KEYS: PlayerBuzzKey[] = PLAYER_BUZZ_KEY_OPTIONS;

export const PLAYER_AVATAR_OPTIONS: BuiltInPlayerAvatarId[] = [
  "robot",
  "fox",
  "owl",
  "cat",
  "koala",
  "frog"
];

export const PLAYER_AVATAR_LABELS: Record<BuiltInPlayerAvatarId, string> = {
  robot: "Robot",
  fox: "Fox",
  owl: "Owl",
  cat: "Cat",
  koala: "Koala",
  frog: "Frog"
};

export const PLAYER_BUILTIN_AVATAR_SOURCES: Record<BuiltInPlayerAvatarId, string> = {
  robot: robotAvatarSrc,
  fox: foxAvatarSrc,
  owl: owlAvatarSrc,
  cat: catAvatarSrc,
  koala: koalaAvatarSrc,
  frog: frogAvatarSrc
};

export const DEFAULT_SETUP_AVATARS: BuiltInPlayerAvatarId[] = ["robot", "fox", "owl"];

export function getPlayerAvatarSrc({
  avatarId,
  customAvatarDataUrl
}: Pick<PlayerAvatarData, "avatarId" | "customAvatarDataUrl">): string {
  if (avatarId === "custom" && customAvatarDataUrl) {
    return customAvatarDataUrl;
  }

  const fallbackAvatarId = DEFAULT_SETUP_AVATARS[0];

  if (!fallbackAvatarId) {
    throw new Error("Default avatar list cannot be empty");
  }

  const resolvedAvatarId = avatarId === "custom" ? fallbackAvatarId : avatarId;

  return PLAYER_BUILTIN_AVATAR_SOURCES[resolvedAvatarId];
}
