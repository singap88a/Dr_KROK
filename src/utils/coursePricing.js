const toNumber = (value) => Number(value) || 0;

export const formatHryvnia = (amount) => `₴${toNumber(amount).toFixed(2)}`;

/** Installment fields to keep when a page maps a raw API course to its own shape. */
export const getInstallmentFields = (course) => ({
  is_installment_enabled: Boolean(course.is_installment_enabled),
  installment_total_price: course.installment_total_price ?? null,
  installment_months: course.installment_months ?? null,
  installment_monthly_amount: course.installment_monthly_amount ?? null,
  installment_down_payment: course.installment_down_payment ?? null,
});

/** Works out what to show for a course: the monthly installment, or the cash price. */
export const getCoursePricing = (course) => {
  const originalPrice = toNumber(course?.price);
  const discountPercent = toNumber(course?.discount);
  const cashPrice = originalPrice - (originalPrice * discountPercent) / 100;

  const monthlyAmount = toNumber(course?.installment_monthly_amount);
  const months = toNumber(course?.installment_months);
  const installmentTotal =
    toNumber(course?.installment_total_price) || monthlyAmount * months;

  return {
    originalPrice,
    discountPercent,
    cashPrice,
    hasInstallment: Boolean(course?.is_installment_enabled) && monthlyAmount > 0,
    monthlyAmount,
    months,
    installmentTotal,
    // Only when paying at once is really cheaper than the installment plan
    cashSaving: Math.max(0, installmentTotal - cashPrice),
  };
};
