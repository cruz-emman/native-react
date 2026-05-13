export function formatCurrency(value: number, currency: string = "PHP"): string {
    try {
        return new Intl.NumberFormat("en-PH", {
            style: "currency",
            currency,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(value);
    } catch {
        return `₱${value.toFixed(2)}`;
    }
}
