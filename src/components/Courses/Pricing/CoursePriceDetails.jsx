import React from "react";
import { useTranslation } from "react-i18next";
import { formatHryvnia, getCoursePricing } from "../../../utils/coursePricing";

/**
 * Price block of the video and live course details pages. With installments the
 * monthly amount leads, its breakdown follows, then the offer to pay in full.
 */
export default function CoursePriceDetails({ course }) {
  const { t } = useTranslation();
  const p = getCoursePricing(course);

  const originalPrice = p.discountPercent > 0 && (
    <>
      <span className="text-base line-through text-text-muted">{formatHryvnia(p.originalPrice)}</span>
      <span className="px-2 py-1 text-xs font-semibold text-white bg-red-600 rounded">
        {Math.round(p.discountPercent)}%
      </span>
    </>
  );

  if (!p.hasInstallment) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-xl font-bold text-primary sm:text-2xl">{formatHryvnia(p.cashPrice)}</span>
        {originalPrice}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-2xl font-bold text-primary sm:text-3xl">
            {formatHryvnia(p.monthlyAmount)}
            <span className="text-base font-semibold text-text-muted">
              /{t("installments.month", "mo")}
            </span>
          </span>
          <span className="px-2.5 py-1 text-xs font-bold text-white rounded-md bg-emerald-600">
            {t("installments.installmentAvailable", "Installment Available")}
          </span>
        </div>
        <p className="text-sm text-text-secondary">
          {p.months > 0 && (
            <>
              {t("installments.payments", "Payments")}:{" "}
              <strong className="text-text">
                {p.months} × {formatHryvnia(p.monthlyAmount)}
              </strong>
              {" • "}
            </>
          )}
          {t("installments.totalInstallmentPrice", "Total Installment Price")}:{" "}
          <strong className="text-text">{formatHryvnia(p.installmentTotal)}</strong>
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 p-3 border rounded-xl bg-emerald-500/10 border-emerald-500/20">
        <div>
          <p className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
            {p.cashSaving > 0
              ? t("installments.payOnceAndSave", "Pay in full and save ₴{{amount}}", {
                  amount: p.cashSaving.toFixed(2),
                })
              : t("installments.orPayOnce", "Or pay in full at once")}
          </p>
          <p className="text-xs text-text-muted">
            {t("installments.payOnceHint", "One payment, no monthly installments")}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-bold text-emerald-800 dark:text-emerald-300">
            {formatHryvnia(p.cashPrice)}
          </span>
          {originalPrice}
        </div>
      </div>
    </div>
  );
}
