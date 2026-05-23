import type { ColorToken } from "@/data/designSystemTokens";

type TokenSwatchProps = {
  token: ColorToken;
};

export function TokenSwatch({ token }: TokenSwatchProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-brand-secondary-10 bg-white p-3">
      <div
        className="h-16 w-full rounded-lg border border-brand-secondary-10"
        style={{ backgroundColor: token.hex }}
      />
      <div className="flex flex-col gap-0.5 font-lato text-sm">
        <span className="font-semibold text-brand-secondary-100-text">
          {token.name}
        </span>
        <span className="text-brand-secondary-40">{token.hex}</span>
        <code className="text-xs text-brand-secondary-60">
          bg-{token.tailwind}
        </code>
        <code className="text-xs text-brand-secondary-60">
          text-{token.tailwind}
        </code>
      </div>
    </div>
  );
}
