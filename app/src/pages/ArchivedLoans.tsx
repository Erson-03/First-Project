import { useEffect, useState } from "react";
import LoansTable from "../components/LoansTable";
import type { Loan } from "../data/mock";

export default function ArchivedLoans() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLoans() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:5000/api/loans",
        );

        if (!response.ok) {
          throw new Error("Failed to load archived loans.");
        }

        const data: Loan[] = await response.json();

        const archivedLoans = data.filter(
          (loan) =>
            loan.status === "Loan Funded" &&
            Boolean(loan.calcCompleted) &&
            Boolean(loan.payrollProcessed),
        );

        setLoans(archivedLoans);
      } catch (err) {
        console.error("Failed to fetch archived loans:", err);

        setError(
          "Unable to load archived loans. Make sure the backend is running.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadLoans();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-8 text-center">
        Loading archived loans...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center text-red-700">
        {error}
      </div>
    );
  }

  return (
    <LoansTable
      title="Archived Loans"
      data={loans}
    />
  );
}