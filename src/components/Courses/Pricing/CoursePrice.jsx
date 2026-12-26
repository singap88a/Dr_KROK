import React from "react";
import { useTranslation } from "react-i18next";
import { formatHryvnia, getCoursePricing } from "../../../utils/coursePricing";

/**
 * Price on course cards. Courses with installments show the monthly amount,
 * the others show the cash price.
 */
export default function CoursePrice({ course, priceClass = "text-xl", alignEnd = false }) {
  const { t } = useTranslation();
  const p = getCoursePricing(course);

  if (p.hasInstallment) {
    return (
      <div className={`flex flex-col gap-1 ${alignEnd ? "items-end" : "items-start"}`}>
        <span className={`${priceClass} font-bold leading-tight text-primary whitespace-nowrap`}>
          {formatHryvnia(p.monthlyAmount)}
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            /{t("installments.month", "mo")}
          </span>
        </span>
        <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md whitespace-nowrap text-emerald-700 bg-emerald-50 border border-emerald-200 dark:text-emerald-300 dark:bg-emerald-950/40 dark:border-emerald-800/60">
          {t("installments.installment", "Installment")}
          {p.months > 0 && ` • ${p.months} ${t("installments.months", "months")}`}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`${priceClass} font-bold text-primary`}>{formatHryvnia(p.cashPrice)}</span>
      {p.discountPercent > 0 && (
        <span className="text-sm text-gray-400 line-through">{formatHryvnia(p.originalPrice)}</span>
      )}
    </div>
  );
}
