import type { Topic } from "../../types";
import { fundamentalsTopics } from "./fundamentals";
import { arraysStringsTopics } from "./arraysStrings";
import { basicStructuresTopics } from "./basicStructures";
import { sortingSearchingTopics } from "./sortingSearching";
import { treesHeapsGraphsTopics } from "./treesHeapsGraphs";
import { remainingTopics } from "./remaining";

export const topics: Topic[] = [
  ...fundamentalsTopics,
  ...arraysStringsTopics,
  ...basicStructuresTopics,
  ...sortingSearchingTopics,
  ...treesHeapsGraphsTopics,
  ...remainingTopics,
].sort((a, b) => a.order - b.order);

export const topicsBySlug = Object.fromEntries(topics.map((t) => [t.slug, t])) as Record<string, Topic>;

export function getTopicsByStage(stageId: string): Topic[] {
  return topics.filter((t) => t.stageId === stageId).sort((a, b) => a.order - b.order);
}
