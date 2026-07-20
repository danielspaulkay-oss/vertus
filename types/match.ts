export type MatchStatus =
  | "Not Started"
  | "Scheduled"
  | "Live"
  | "Paused"
  | "Finished";

export type MatchQuarter =
  | "Q1"
  | "Q2"
  | "Half Time"
  | "Q3"
  | "Q4"
  | "SO"
  | "Finished";

export interface MatchClockState {
  status: MatchStatus;
  quarter: MatchQuarter;
  secondsRemaining: number;
}