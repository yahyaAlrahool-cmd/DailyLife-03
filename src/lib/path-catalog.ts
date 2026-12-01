import { evaluateStageTestPass, type LearningPathState } from "@/services/learningPath";
import type { PathLevel, StageDefinition } from "@/services/learningPath.schemas";

export const PATH_LEVELS: readonly PathLevel[] = ["A1", "A2", "B1", "B2"];

export type StageIconKind =
  | "requests"
  | "clock"
  | "home"
  | "compass"
  | "layers"
  | "book"
  | "briefcase"
  | "map"
  | "message"
  | "file"
  | "wrench"
  | "mic"
  | "scale"
  | "sliders"
  | "headphones"
  | "award";

export type StageTileState = "locked" | "available" | "in_progress" | "completed";

export type StageGridTile = {
  id: string;
  level: PathLevel;
  numberLabel: string;
  shortTitle: string;
  description: string;
  icon: StageIconKind;
  state: StageTileState;
  isCurrent: boolean;
  isFirstTouch: boolean;
  completedUnits: number;
  totalUnits: number;
  passPct: number | null;
  lockReason: string | null;
  hasPlayableStage: boolean;
};

export type LevelCatalogSummary = {
  level: PathLevel;
  label: string;
  subtitle: string;
  unlocked: boolean;
  lockReason: string | null;
  tiles: StageGridTile[];
};

const LEVEL_ORDER: Record<PathLevel, number> = {
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
};

type StageCatalogItem = {
  id: string;
  level: PathLevel;
  numberLabel: string;
  shortTitle: string;
  description: string;
  icon: StageIconKind;
  defaultTotalUnits: number;
  prerequisiteLabel: string;
};

const LEVEL_META: Record<
  PathLevel,
  { label: string; subtitle: string; unlockAfter: string | null }
> = {
  A1: { label: "A1", subtitle: "Foundations & everyday survival", unlockAfter: null },
  A2: {
    label: "A2",
    subtitle: "Routines, past stories & word families",
    unlockAfter: "Complete A1 first",
  },
  B1: {
    label: "B1",
    subtitle: "Opinions, summaries & work calls",
    unlockAfter: "Complete A2 first",
  },
  B2: { label: "B2", subtitle: "Nuance, arguments & fluency", unlockAfter: "Complete B1 first" },
};

const STAGE_CATALOG: readonly StageCatalogItem[] = [
  // A1 (8 playable stages)
  {
    id: "A1-1",
    level: "A1",
    numberLabel: "01",
    shortTitle: "Everyday Needs",
    description: "Polite requests, want/need/have, 16 core words, market story & stage check.",
    icon: "requests",
    defaultTotalUnits: 13,
    prerequisiteLabel: "",
  },
  {
    id: "A1-2",
    level: "A1",
    numberLabel: "02",
    shortTitle: "Me and My Family",
    description: "Verb be, possessives, introductions, family words & story.",
    icon: "book",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 01 first",
  },
  {
    id: "A1-3",
    level: "A1",
    numberLabel: "03",
    shortTitle: "Daily Routines",
    description: "Present simple habits, telling time, days of the week & schedule story.",
    icon: "clock",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 02 first",
  },
  {
    id: "A1-4",
    level: "A1",
    numberLabel: "04",
    shortTitle: "Home and Places",
    description: "There is/are, prepositions of place, rooms & neighborhood places.",
    icon: "home",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 03 first",
  },
  {
    id: "A1-5",
    level: "A1",
    numberLabel: "05",
    shortTitle: "Food and Shopping",
    description: "Countable/uncountable nouns, How much/many, some/any & grocery prices.",
    icon: "layers",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 04 first",
  },
  {
    id: "A1-6",
    level: "A1",
    numberLabel: "06",
    shortTitle: "Likes and Abilities",
    description: "like/love/don't like, can/can't abilities, hobbies & community story.",
    icon: "mic",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 05 first",
  },
  {
    id: "A1-7",
    level: "A1",
    numberLabel: "07",
    shortTitle: "Getting Around",
    description: "Directions (Go straight, Turn left/right) and transport with by/on.",
    icon: "map",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 06 first",
  },
  {
    id: "A1-8",
    level: "A1",
    numberLabel: "08",
    shortTitle: "Now and Plans",
    description: "Present continuous (-ing), going to for plans & A1 finale check.",
    icon: "compass",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 07 first",
  },
  // A2 (8 playable stages)
  {
    id: "A2-1",
    level: "A2",
    numberLabel: "01",
    shortTitle: "Past Simple (regular)",
    description: "Completed yesterday actions with -ed verbs, didn't + base, and Did you...?",
    icon: "clock",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Complete A1 first",
  },
  {
    id: "A2-2",
    level: "A2",
    numberLabel: "02",
    shortTitle: "Past Simple (irregular)",
    description: "High-frequency irregular past verbs (went, saw, found, bought) and time words.",
    icon: "book",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 01 first",
  },
  {
    id: "A2-3",
    level: "A2",
    numberLabel: "03",
    shortTitle: "Comparatives & Superlatives",
    description: "Comparing prices, transport, and quality with -er/more and -est/most.",
    icon: "scale",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 02 first",
  },
  {
    id: "A2-4",
    level: "A2",
    numberLabel: "04",
    shortTitle: "Future: will & going to",
    description: "Planned dinner intentions (going to) vs quick promises and weather (will).",
    icon: "compass",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 03 first",
  },
  {
    id: "A2-5",
    level: "A2",
    numberLabel: "05",
    shortTitle: "Modals: should, must, have to",
    description: "Practical health advice, public signs, and required vs optional duties.",
    icon: "briefcase",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 04 first",
  },
  {
    id: "A2-6",
    level: "A2",
    numberLabel: "06",
    shortTitle: "Word Families I",
    description: "Affix families (-able, -er, -ful, -less) verified against an approved dictionary.",
    icon: "layers",
    defaultTotalUnits: 14,
    prerequisiteLabel: "Pass stage 05 first",
  },
  {
    id: "A2-7",
    level: "A2",
    numberLabel: "07",
    shortTitle: "Quantifiers & Present Perfect",
    description: "Count/non-count quantifiers and sharing life experiences with Have you ever...?",
    icon: "message",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 06 first",
  },
  {
    id: "A2-8",
    level: "A2",
    numberLabel: "08",
    shortTitle: "Review & Mini Project",
    description: "A2 capstone travel plan integrating past stories, comparisons, modals, and plans.",
    icon: "map",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 07 first",
  },
  // B1
  {
    id: "B1-1",
    level: "B1",
    numberLabel: "01",
    shortTitle: "Opinions & Reasons",
    description: "Explaining preferences and linking ideas clearly.",
    icon: "message",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Complete A2 first",
  },
  {
    id: "B1-2",
    level: "B1",
    numberLabel: "02",
    shortTitle: "News & Summaries",
    description: "Capturing main points from short talks and articles.",
    icon: "file",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 01 first",
  },
  {
    id: "B1-3",
    level: "B1",
    numberLabel: "03",
    shortTitle: "Problem Solving",
    description: "Conditionals, troubleshooting, and clarifying questions.",
    icon: "wrench",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 02 first",
  },
  {
    id: "B1-4",
    level: "B1",
    numberLabel: "04",
    shortTitle: "Meetings & Calls",
    description: "Natural turn-taking and concise written follow-ups.",
    icon: "mic",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 03 first",
  },
  // B2
  {
    id: "B2-1",
    level: "B2",
    numberLabel: "01",
    shortTitle: "Structured Arguments",
    description: "Weighing trade-offs and supporting claims with evidence.",
    icon: "scale",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Complete B1 first",
  },
  {
    id: "B2-2",
    level: "B2",
    numberLabel: "02",
    shortTitle: "Nuance & Tone",
    description: "Register shifts, hedging, and idiomatic precision.",
    icon: "sliders",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 01 first",
  },
  {
    id: "B2-3",
    level: "B2",
    numberLabel: "03",
    shortTitle: "Articles & Talks",
    description: "Rapid listening comprehension and synthesis writing.",
    icon: "headphones",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 02 first",
  },
  {
    id: "B2-4",
    level: "B2",
    numberLabel: "04",
    shortTitle: "Fluency Synthesis",
    description: "Sustained speaking and B2 mastery evaluation.",
    icon: "award",
    defaultTotalUnits: 13,
    prerequisiteLabel: "Pass stage 03 first",
  },
];

export function mapStageOrBandToPathLevel(code: string): PathLevel {
  if (code.startsWith("B2")) return "B2";
  if (code.startsWith("B1")) return "B1";
  if (code.startsWith("A2")) return "A2";
  return "A1";
}

export function resolvePlacedLevel(state: LearningPathState): PathLevel {
  if (state.placementAttempt) {
    return mapStageOrBandToPathLevel(state.placementAttempt.overallStartStage);
  }
  return mapStageOrBandToPathLevel(state.activeStageId);
}

function parseA1StageNum(code: string): number {
  const match = /^A1-([1-8])$/.exec(code);
  return match ? Number(match[1]) : 1;
}

function parseA2StageNum(code: string): number {
  const match = /^A2-([1-8])$/.exec(code);
  return match ? Number(match[1]) : 1;
}

export function buildLevelCatalog(
  state: LearningPathState,
  liveStages: readonly StageDefinition[],
): LevelCatalogSummary[] {
  const placedLevel = resolvePlacedLevel(state);
  const liveById = new Map(liveStages.map((s) => [s.id, s]));

  const devUnlockAll = import.meta.env.DEV === true && state.devUnlockAllStages === true;

  // Placement above A1 unlocks all A1 stages + A2
  const placedAboveA1 = LEVEL_ORDER[placedLevel] >= LEVEL_ORDER.A2;
  const placedA1Num = placedAboveA1
    ? 8
    : state.placementAttempt
      ? parseA1StageNum(state.placementAttempt.overallStartStage)
      : 1;
  const activeA1Num =
    LEVEL_ORDER[mapStageOrBandToPathLevel(state.activeStageId)] >= LEVEL_ORDER.A2
      ? 8
      : parseA1StageNum(state.activeStageId);

  // Determine highest A1 stage passed cleanly (>=80% overall, >=60% per skill)
  let highestPassedA1 = 0;
  for (let n = 1; n <= 8; n++) {
    const st = liveById.get(`A1-${n}`);
    if (st && evaluateStageTestPass(state.unitScores, st).passed) {
      highestPassedA1 = n;
    } else {
      break;
    }
  }
  const maxUnlockedA1Stage = devUnlockAll
    ? 8
    : Math.min(8, Math.max(1, highestPassedA1 + 1, placedA1Num, activeA1Num));

  // Placement above A2 unlocks all A2 stages; B1 & B2 remain locked previews unless devUnlockAll
  const placedAboveA2 = LEVEL_ORDER[placedLevel] >= LEVEL_ORDER.B1;
  const placedA2Num = placedAboveA2
    ? 8
    : state.placementAttempt && placedLevel === "A2"
      ? parseA2StageNum(state.placementAttempt.overallStartStage)
      : 1;
  const activeLevel = mapStageOrBandToPathLevel(state.activeStageId);
  const activeA2Num =
    LEVEL_ORDER[activeLevel] >= LEVEL_ORDER.B1
      ? 8
      : activeLevel === "A2"
        ? parseA2StageNum(state.activeStageId)
        : 1;

  let highestPassedA2 = 0;
  for (let n = 1; n <= 8; n++) {
    const st = liveById.get(`A2-${n}`);
    if (st && evaluateStageTestPass(state.unitScores, st).passed) {
      highestPassedA2 = n;
    } else {
      break;
    }
  }
  const maxUnlockedA2Stage = devUnlockAll
    ? 8
    : Math.min(8, Math.max(1, highestPassedA2 + 1, placedA2Num, activeA2Num));

  // Unlock level A2 when A1-8 is passed (or placed at A2+); B1 and B2 stay locked previews
  const a1Eighth = liveById.get("A1-8");
  const a1Complete = a1Eighth ? evaluateStageTestPass(state.unitScores, a1Eighth).passed : false;
  const maxUnlockedOrder = devUnlockAll
    ? LEVEL_ORDER.B2
    : Math.min(
        LEVEL_ORDER.A2,
        Math.max(
          LEVEL_ORDER[placedLevel],
          LEVEL_ORDER[activeLevel],
          a1Complete ? LEVEL_ORDER.A2 : LEVEL_ORDER.A1,
        ),
      );

  return PATH_LEVELS.map((level) => {
    const unlocked = devUnlockAll || LEVEL_ORDER[level] <= maxUnlockedOrder;
    const meta = LEVEL_META[level];
    const items = STAGE_CATALOG.filter((item) => item.level === level);

    const tiles: StageGridTile[] = items.map((item) => {
      const liveStage = liveById.get(item.id);
      if (!unlocked) {
        return {
          id: item.id,
          level,
          numberLabel: item.numberLabel,
          shortTitle: item.shortTitle,
          description: item.description,
          icon: item.icon,
          state: "locked",
          isCurrent: false,
          isFirstTouch: false,
          completedUnits: 0,
          totalUnits: item.defaultTotalUnits,
          passPct: null,
          lockReason: item.numberLabel === "01" ? meta.unlockAfter : item.prerequisiteLabel,
          hasPlayableStage: Boolean(liveStage),
        };
      }

      if (level === "A1") {
        const stageNum = parseA1StageNum(item.id);
        if (!devUnlockAll && stageNum > maxUnlockedA1Stage) {
          return {
            id: item.id,
            level,
            numberLabel: item.numberLabel,
            shortTitle: item.shortTitle,
            description: item.description,
            icon: item.icon,
            state: "locked",
            isCurrent: false,
            isFirstTouch: false,
            completedUnits: 0,
            totalUnits: item.defaultTotalUnits,
            passPct: null,
            lockReason: item.prerequisiteLabel || `Pass stage 0${stageNum - 1} first`,
            hasPlayableStage: Boolean(liveStage),
          };
        }
      }

      if (level === "A2") {
        const stageNum = parseA2StageNum(item.id);
        if (!devUnlockAll && stageNum > maxUnlockedA2Stage) {
          return {
            id: item.id,
            level,
            numberLabel: item.numberLabel,
            shortTitle: item.shortTitle,
            description: item.description,
            icon: item.icon,
            state: "locked",
            isCurrent: false,
            isFirstTouch: false,
            completedUnits: 0,
            totalUnits: item.defaultTotalUnits,
            passPct: null,
            lockReason: item.prerequisiteLabel || `Pass stage 0${stageNum - 1} first`,
            hasPlayableStage: Boolean(liveStage),
          };
        }
      }

      if (!liveStage) {
        return {
          id: item.id,
          level,
          numberLabel: item.numberLabel,
          shortTitle: item.shortTitle,
          description: item.description,
          icon: item.icon,
          state: "locked",
          isCurrent: false,
          isFirstTouch: false,
          completedUnits: 0,
          totalUnits: item.defaultTotalUnits,
          passPct: null,
          lockReason: devUnlockAll
            ? "Mock content not added yet"
            : item.prerequisiteLabel || "Unlock previous stage first",
          hasPlayableStage: false,
        };
      }

      const visibleUnits = liveStage.units.filter(
        (u) => !(liveStage.level === "A1" && u.kind === "word_family"),
      );
      const completedUnits = visibleUnits.filter((u) => u.completed).length;
      const totalUnits = visibleUnits.length;
      const testSummary = evaluateStageTestPass(state.unitScores, liveStage);

      let tileState: StageTileState = "available";
      if (testSummary.completedAll && testSummary.passed) {
        tileState = "completed";
      } else if (state.activeStageId === liveStage.id || completedUnits > 0) {
        tileState = "in_progress";
      }

      return {
        id: liveStage.id,
        level,
        numberLabel: item.numberLabel,
        shortTitle: item.shortTitle,
        description: item.description,
        icon: item.icon,
        state: tileState,
        isCurrent: state.activeStageId === liveStage.id && tileState !== "completed",
        isFirstTouch: completedUnits === 0 && tileState === "in_progress",
        completedUnits,
        totalUnits,
        passPct: testSummary.completedAll ? testSummary.overallPct : null,
        lockReason: null,
        hasPlayableStage: true,
      };
    });

    return {
      level,
      label: meta.label,
      subtitle: meta.subtitle,
      unlocked,
      lockReason: unlocked ? null : meta.unlockAfter,
      tiles,
    };
  });
}
