import { useState, type ReactNode } from "react";

type QuestionCardProps = {
  title: string;
  children: ReactNode;
};

export default function QuestionCard({ title, children }: QuestionCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-[620px] bg-white shadow-xl rounded p-5">
      <div className="flex justify-between items-center">
        <span className="capitalize text-slate-800">{title}</span>

        <button
          onClick={() => setIsOpen((v) => !v)}
          className="hover:scale-90 cursor-pointer"
         
        >
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <rect
              x="1"
              y="1"
              width="28"
              height="28"
              rx="6"
              fill="none"
              stroke="#c59d5f"
              strokeWidth="2"
            />
            {isOpen ? (
              <path
                d="M8 15h14"
                stroke="#c59d5f"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M15 8v14M8 15h14"
                stroke="#c59d5f"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="mt-4 flex flex-col gap-4">
          <hr />
          <div className="text-[#617d98]">{children}</div>
        </div>
      )}
    </div>
  );
}
