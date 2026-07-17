import LoansTable from "@/components/LoansTable";
import { loans } from "@/data/mock";

export default function FundedLoans() {
  const fundedLoans = loans.filter(
    (loan) => loan.status === "Loan Funded",
  );

  return (
    <LoansTable
      title="Loans & Commissions"
      data={fundedLoans}
    />
  );
}