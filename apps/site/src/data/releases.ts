import { VERSION } from '../lib/downloads';

// Releases for /changelog and llms.txt, newest first.
export interface Release {
  v: string;
  title: string;
  points: string[];
}

export const releases: Release[] = [
  {
    v: VERSION,
    title: 'Your team, and agents that talk',
    points: [
      'The Team view: each coworker, whether they are online, and their agents live. Follow a run, leave a note on its task, or message the agent.',
      'The Hub: browse and install mods other people made, each pinned to a commit.',
      'Sign in to Linear and connect projects from Settings, with no API key.',
      'Mail wakes a running agent. Claude Code hears a message at its next tool call, Codex when its turn ends, and an idle run starts a turn to answer it.',
      'Ask and wait: an agent can ask a teammate or another agent a question and wait for the answer, and a message can carry a deadline.',
      'Sessions say what they are for, so your agent can find the right agent to ask by what it does.',
      'Words from outside your core are fenced off from your own, so a message cannot pass for an instruction from you.',
      'Teammates need 1.0.1 for mail. Until everyone on a project updates, mail waits and names who must update.',
    ],
  },
  {
    v: '1.0.0',
    title: 'The rewrite',
    points: [
      'A new native macOS app. Every panel is a small JavaScript file and every theme is a file, so you or your agent can change any of it.',
      'Each person talks to their own Overseer. It plans, creates tasks, sends Claude Code or Codex, and flags you only when a task needs your input.',
      'Finished work lands as a GitHub pull request after your project’s own checks pass. Review comments on the pull request go back to the agent.',
      'Planning moves into the app: My week, Allocation, Projects, Timeline and Graph.',
      'Teams on a hosted server at team.dispatch.foo that stores only end-to-end encrypted data. Sign in with Linear.',
      'Two-way Linear sync.',
    ],
  },
];
