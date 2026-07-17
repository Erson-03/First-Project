import { useEffect, useState } from "react";
import LoansTable from "../components/LoansTable";
import type { Loan } from "../data/mock";

export default function FundedLoans() {
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadLoans() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:5000/api/loans");

        if (!response.ok) {
          throw new Error("Failed to load loans.");
        }

        const data: Loan[] = await response.json();

        setLoans(
          data.filter((loan) => loan.status === "Loan Funded"),
        );
      } catch (err) {
        console.error(err);
        setError("Unable to connect to the backend.");
      } finally {
        setLoading(false);
      }
    }

    loadLoans();
  }, []);

  if (loading) {
    return (
      <div className="rounded-2xl border bg-white p-8 text-center">
        Loading funded loans...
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
      title="Funded Loans"
      data={loans}
    />
  );
}