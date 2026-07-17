import LoansTable from "../components/LoansTable";
import { loans } from "../data/mock";

export default function ArchivedLoans() {
  const archived = loans.filter((l) => l.status === "Loan Funded" && l.calcCompleted && l.payrollProcessed);
  return <LoansTable title="Archived Loans" data={archived} />;
}
