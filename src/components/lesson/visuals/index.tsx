import type { ComponentType } from "react";
import { Guessing, LastMove, Middle, Miss, RowLength } from "./Actions";
import { Looking, Memory, PlantChoice, Saves, Schedule, Travel } from "./Experiments";
import { CaptionGrade, Matching, Projector, Rotation, Temperature } from "./Language";
import { Blend, ChunkRate, FlowStep, JointAngle } from "./Motion";
import { AttentionShares, GuessOrder, PatchGrid, Pooling, TokenLookup } from "./Perception";
import { AverageLoss, GraspSlope, Lifts, Precision } from "./Results";
import { Averaging, Descent, Loss, Passes, Pixel } from "./Training";

import { Accumulation, Normalize, TwoTargets, Windows, Latency, Drift, Comparisons, Following } from "./Planning";
import { ChanceTest, LookShare, Repeat, Stride, Difference, Turn, Grammar } from "./Practice";
import { OneHot, AttentionValues, Residual, Gap, Cutoff, CacheSavings } from "./Reading";
import { LocationTag, Pairs, Sequence, Neighbours, Projection } from "./Seeing";

// Server-only selection. Each position follows the order of formulas in the lesson's math.ts.
export const demos: Record<string, ComponentType[]> = {
  "00-the-route": [Lifts, Precision],
  "10-tokens": [TokenLookup, OneHot],
  "11-the-transformer-block": [AttentionShares, AttentionValues, Residual],
  "12-positions": [Rotation, Gap],
  "13-training-a-language-model": [Loss, Descent],
  "14-generation": [Temperature, Cutoff, CacheSavings],
  "20-images-to-tokens": [PatchGrid, LocationTag],
  "21-pooled-vs-patch-tokens": [Pooling, Pairs],
  "22-pretrained-vision-encoders": [Matching],
  "30-joining-vision-and-language": [Projector, Sequence, Neighbours],
  "31-training-a-vlm": [CaptionGrade, Projection],
  "32-testing-a-vlm": [GuessOrder, ChanceTest],
  "40-action-spaces": [JointAngle, Accumulation, Normalize],
  "41-flow-matching": [TwoTargets, Blend, FlowStep],
  "42-chunks-and-execution": [ChunkRate, Windows, Latency],
  "43-imitation-learning": [Miss, Drift],
  "50-what-the-action-head-sees": [RowLength, Comparisons],
  "51-language-conditioning": [Guessing, Following],
  "52-history-and-shortcuts": [LastMove, LookShare],
  "61-pretrained-backbones": [Memory],
  "71-how-much-data-and-training": [Passes],
  "72-which-demonstrations-teach": [Looking, Repeat],
  "80-the-training-loop": [Stride, Averaging],
  "81-surviving-long-runs": [Saves],
  "90-closed-loop-evaluation": [() => <Precision later />, Difference],
  "91-loss-is-not-success": [AverageLoss],
  "92-measuring-failure": [GraspSlope],
  "93-train-inference-skew": [Pixel],
  "101-case-pick-target": [Middle],
  "110-toward-real-tasks": [Travel, Turn],
  "111-pruning-a-plant": [Schedule],
  "112-reasoning-before-acting": [PlantChoice, Grammar],
};
