import Image from "next/image";

import { ExpenseCompany } from "@/entities";
import { companyLabels } from "@/lib/expenses";

type Props = {
  company?: ExpenseCompany;
  decorative?: boolean;
};

export function ExpenseCompanyAvatar({
  company = ExpenseCompany.DevNodes,
  decorative = false,
}: Props) {
  const label = companyLabels[company];
  const isDevNodes = company === ExpenseCompany.DevNodes;
  const imageSize = isDevNodes ? 40 : 20;

  return (
    <span
      className="inline-flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted ring-1 ring-inset ring-border"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      title={decorative ? undefined : label}
    >
      <Image
        src={isDevNodes ? "/icons/icon-192.png" : "/icons/venota.png"}
        alt=""
        width={imageSize}
        height={imageSize}
        className="max-w-none shrink-0 object-contain"
      />
    </span>
  );
}
