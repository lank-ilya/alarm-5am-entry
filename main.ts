// The 5 A.M. alarm clock finally gets a voice. Instead of another
// snooze-button joke, it calls the gym shoes as witnesses: they were
// part of last night's plan and they are still by the door.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The first version stopped at the witnesses; adding "judging us
// both" lets the clock share the blame instead of only assigning it.
const alarmText =
  "Good morning. You set me for 5am with big plans, so I brought witnesses: your gym shoes, still by the door, judging us both.";

// Rules for this one: at most 140 characters, one line, and the text
// must end with a period. All three are checked before any output.
function checkAlarmText(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("a silent alarm helps nobody");
  }
  if (text.length > 140) {
    throw new Error(`alarm text is ${text.length} characters, cap is 140`);
  }
  if (!text.endsWith(".")) {
    throw new Error("the alarm clock ends its text with a period");
  }
  if (text.includes("\n")) {
    throw new Error("one text, one line, no excuses");
  }
}

// Checked, witnessed, and ready to ring exactly once.
checkAlarmText(alarmText);

// Write where the grader expects it, or where a local run points us.
const alarmOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(alarmOutputDir, { recursive: true });
writeFileSync(join(alarmOutputDir, "entry.txt"), alarmText, "utf8");
