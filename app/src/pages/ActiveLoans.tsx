import { useMemo, useState } from "react";
import { loans, netCommission, fmtMoney } from "@/data/mock";
import "./ActiveLoans.css";

type LoanItem = (typeof loans)[number];

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const activeStatuses = [
  "Loan Setup",
  "Disclosed",
  "Submitted to Underwriting",
  "Docs Out",
  "Clear to Close",
  "Docs Signed",
];

function formatDate(date?: string | null) {
  if (!date) {
    return "No date set";
  }

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-CA");
}

function getMonthFromDate(date?: string | null) {
  if (!date) {
    return "";
  }

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return months[parsedDate.getMonth()];
}

function getStatusClass(status: string) {
  return status.toLowerCase().replaceAll(" ", "-");
}

export default function ActiveLoans() {
  const [searchText, setSearchText] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All Types");
  const [selectedMonth, setSelectedMonth] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 25;

  const filteredLoans = useMemo(() => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return loans.filter((loan: LoanItem) => {
      const isActive = activeStatuses.includes(loan.status);

      const matchesSearch =
        normalizedSearch === "" ||
        loan.borrower.toLowerCase().includes(normalizedSearch) ||
        loan.id.toLowerCase().includes(normalizedSearch) ||
        loan.primaryLO.toLowerCase().includes(normalizedSearch) ||
        loan.state.toLowerCase().includes(normalizedSearch);

      const matchesStatus =
        selectedStatus === "All Types" ||
        loan.status === selectedStatus;

      const loanMonth = getMonthFromDate(
        loan.fundedDate ||
          loan.calcCompleted ||
          loan.payrollProcessed,
      );

      const matchesMonth =
        selectedMonth === "All" || loanMonth === selectedMonth;

      return (
        isActive &&
        matchesSearch &&
        matchesStatus &&
        matchesMonth
      );
    });
  }, [searchText, selectedStatus, selectedMonth]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredLoans.length / rowsPerPage),
  );

  const displayedLoans = filteredLoans.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  function resetFilters() {
    setSearchText("");
    setSelectedStatus("All Types");
    setSelectedMonth("All");
    setCurrentPage(1);
  }

  function exportCsv() {
    const headers = [
      "Loan ID",
      "Borrower",
      "Status",
      "Funded Date",
      "Calculation Completed",
      "Payroll Processed",
      "Primary LO",
      "LO 2",
      "LO 3",
      "State",
      "Net Commission",
    ];

    const rows = filteredLoans.map((loan) => [
      loan.id,
      loan.borrower,
      loan.status,
      loan.fundedDate || "",
      loan.calcCompleted || "",
      loan.payrollProcessed || "",
      loan.primaryLO,
      loan.lo2 || "",
      loan.lo3 || "",
      loan.state,
      fmtMoney(netCommission(loan)),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value).replaceAll('"', '""')}"`,
          )
          .join(","),
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "active-loans.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (
    <section className="active-loans-page">
      <header className="active-page-header">
        <div>
          <h1>Active Loans</h1>
          <p>Loans currently moving through the pipeline.</p>
        </div>

        <button
          type="button"
          className="export-button"
          onClick={exportCsv}
        >
          <span aria-hidden="true">⇩</span>
          Export
        </button>
      </header>

      <div className="loan-filters">
        <div className="search-wrapper">
          <span className="search-icon" aria-hidden="true">
            ⌕
          </span>

          <input
            type="search"
            value={searchText}
            placeholder="Search borrower, LO, ID..."
            onChange={(event) => {
              setSearchText(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <select
          className="status-select"
          value={selectedStatus}
          onChange={(event) => {
            setSelectedStatus(event.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="All Types">All Types</option>

          {activeStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <div className="month-filter">
          <button
            type="button"
            className={
              selectedMonth === "All" ? "selected" : ""
            }
            onClick={() => {
              setSelectedMonth("All");
              setCurrentPage(1);
            }}
          >
            All
          </button>

          {months.map((month) => (
            <button
              type="button"
              key={month}
              className={
                selectedMonth === month ? "selected" : ""
              }
              onClick={() => {
                setSelectedMonth(month);
                setCurrentPage(1);
              }}
            >
              {month}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="clear-button"
          onClick={resetFilters}
        >
          Clear
        </button>
      </div>

      <div className="loans-table-container">
        <table className="loans-table">
          <thead>
            <tr>
              <th>Loan ID</th>
              <th>Borrower</th>
              <th>Status</th>
              <th>Funded Date</th>
              <th>Calc. Completed</th>
              <th>Payroll Processed</th>
              <th>Primary LO</th>
              <th>LO 2</th>
              <th>LO 3</th>
              <th>State</th>
              <th>Net Comm.</th>
              <th className="actions-heading">
                Details · Notes · Files
              </th>
            </tr>
          </thead>

          <tbody>
            {displayedLoans.length > 0 ? (
              displayedLoans.map((loan) => (
                <tr key={loan.id}>
                  <td className="loan-id">#{loan.id}</td>

                  <td>
                    <strong className="borrower-name">
                      {loan.borrower}
                    </strong>
                  </td>

                  <td>
                    <span
                      className={`status-badge ${getStatusClass(
                        loan.status,
                      )}`}
                    >
                      <span className="status-dot" />
                      {loan.status}
                    </span>
                  </td>

                  <td className="date-cell">
                    {formatDate(loan.fundedDate)}
                  </td>

                  <td>
                    {loan.calcCompleted ? (
                      <div className="completed-date">
                        <span>✓</span>
                        {formatDate(loan.calcCompleted)}
                      </div>
                    ) : (
                      <div className="empty-date">
                        <span>◷</span>
                        No date set
                      </div>
                    )}
                  </td>

                  <td>
                    {loan.payrollProcessed ? (
                      <div className="completed-date">
                        <span>✓</span>
                        {formatDate(loan.payrollProcessed)}
                      </div>
                    ) : (
                      <div className="empty-date">
                        <span>◷</span>
                        No date set
                      </div>
                    )}
                  </td>

                  <td>
                    <strong>{loan.primaryLO}</strong>
                  </td>

                  <td>
                    {loan.lo2 ? (
                      <span>{loan.lo2}</span>
                    ) : (
                      <em className="unassigned">
                        No LO assigned
                      </em>
                    )}
                  </td>

                  <td>
                    {loan.lo3 ? (
                      <span>{loan.lo3}</span>
                    ) : (
                      <button
                        type="button"
                        className="add-lo-button"
                        aria-label={`Add third loan officer for ${loan.borrower}`}
                      >
                        +
                      </button>
                    )}
                  </td>

                  <td>
                    <span className="state-badge">
                      {loan.state}
                    </span>
                  </td>

                  <td className="commission">
                    {fmtMoney(netCommission(loan))}
                  </td>

                  <td>
                    <div className="row-actions">
                      <button
                        type="button"
                        title="View details"
                        aria-label="View details"
                      >
                        ☷
                      </button>

                      <button
                        type="button"
                        className={
                          loan.hasNotes ? "has-update" : ""
                        }
                        title="View notes"
                        aria-label="View notes"
                      >
                        ▧
                      </button>

                      <button
                        type="button"
                        className={
                          loan.filesCount > 0
                            ? "has-update"
                            : ""
                        }
                        title={`${loan.filesCount} files`}
                        aria-label={`${loan.filesCount} files`}
                      >
                        ▱
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="empty-results" colSpan={12}>
                  No active loans match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <footer className="table-footer">
        <span>
          Showing{" "}
          {filteredLoans.length === 0
            ? 0
            : (currentPage - 1) * rowsPerPage + 1}
          –
          {Math.min(
            currentPage * rowsPerPage,
            filteredLoans.length,
          )}{" "}
          of {filteredLoans.length}
        </span>

        <div className="pagination">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage((page) =>
                Math.max(1, page - 1),
              )
            }
          >
            ‹
          </button>

          {Array.from(
            { length: Math.min(totalPages, 5) },
            (_, index) => index + 1,
          ).map((page) => (
            <button
              type="button"
              key={page}
              className={
                currentPage === page ? "current-page" : ""
              }
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage((page) =>
                Math.min(totalPages, page + 1),
              )
            }
          >
            ›
          </button>
        </div>
      </footer>
    </section>
  );
}