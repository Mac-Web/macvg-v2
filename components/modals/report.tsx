"use client";

import type { MacvgReport, User } from "@/generated/prisma/client";
import { useState } from "react";
import Modal from "../ui/modal";
import Button from "../ui/button";
import Input from "../ui/input";
import Textarea from "../ui/textarea";
import Checkbox from "../ui/checkbox";
import { submitReport } from "@/app/actions";

const reportTypes = [
  "Broken Game",
  "Game Request",
  "Site Bug",
  "Inappropriate Content",
  "Harassment or Hate",
  "Spam or Advertising",
  "General Feedback",
];
const labelStyles =
  "flex flex-col gap-y-1 text-sm text-zinc-700 dark:text-zinc-300";

interface ReportProps {
  type?: number;
  context?: Partial<
    Pick<MacvgReport, "commentId" | "gameId" | "userId" | "profileCommentId">
  >;
  close: () => void;
  user?: User;
}

function Report({ type, context, close, user }: ReportProps) {
  const [report, setReport] = useState<MacvgReport>({
    id: "",
    title: "",
    description: "",
    type: type !== undefined ? reportTypes[type] : "",
    commentId: null,
    gameId: null,
    profileCommentId: null,
    userId: user?.id || null,
    createdAt: new Date(),
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit() {
    if (
      report.title.trim().length > 0 &&
      reportTypes.find((t) => t === report.type)
    ) {
      setError(null);
      setLoading(true);
      const reportData = { ...report, ...context };
      console.log("ALERT", reportData);
      await submitReport(reportData);
      setLoading(false);
      close();
      //TODO: add react toast for successful operations
    } else {
      setError("Please enter a valid type and title");
    }
  }

  return (
    <Modal close={close}>
      <h2 className="text-black dark:text-white text-2xl text-center font-bold">
        Submit Feedback
      </h2>
      <label className={labelStyles}>
        <div>
          Type{" "}
          <span className="text-red-500 text-sm" title="Required">
            *
          </span>
        </div>
        <select
          className="bg-zinc-200 dark:bg-zinc-950 border-2 border-zinc-700 text-black dark:text-white rounded cursor-pointer outline-none py-2 appearance-none text-left px-4 duration-300 hover:bg-zinc-300 hover:dark:bg-zinc-900 w-fit text-sm"
          value={report.type || "default"}
          onChange={(e) => setReport({ ...report, type: e.target.value })}
        >
          <option disabled value="default">
            Choose one
          </option>
          {reportTypes.map((r, i) => (
            <option key={i} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <label className={labelStyles}>
        <div>
          Title{" "}
          <span className="text-red-500 text-sm" title="Required">
            *
          </span>
        </div>
        <Input
          placeholder="What are you submitting?"
          value={report.title}
          onchange={(title: string) => setReport({ ...report, title })}
          styles="bg-zinc-200! dark:bg-zinc-900! text-base!"
        />
      </label>
      <label className={labelStyles}>
        Description
        <Textarea
          placeholder="Put more detail here (optional)"
          value={report.description || ""}
          setValue={(description) => setReport({ ...report, description })}
          styles="bg-zinc-200! dark:bg-zinc-900! text-base!"
        />
      </label>
      {user && (
        <Checkbox
          text={`Anonymous (current submitting as ${report.userId ? user.name : "anonymous"})`}
          checked={report.userId ? false : true}
          setChecked={(c) =>
            setReport({ ...report, userId: c ? null : user.id })
          }
        />
      )}
      {error && <div className="text-sm text-red-500">{error}</div>}
      <div className="flex gap-x-3">
        <Button
          text={loading ? "Submitting..." : "Submit"}
          click={handleSubmit}
          primary
        />
        <Button text="Cancel" click={close} />
      </div>
    </Modal>
  );
}

export default Report;
