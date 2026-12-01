import "./pagination.css";

const Pagination = ({ page, setPage, totalPages, jump = 10 }) => {
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const numbers = [];
  for (let i = start; i <= end; i++) numbers.push(i);

  return (
    <div className="btn-pages">
      <button
        disabled={page <= 1}
        onClick={() => setPage((p) => Math.max(1, p - jump))}>
        {"<<<"}
      </button>
      <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
        {"<"}
      </button>

      {start > 1 && (
        <>
          <button onClick={() => setPage(1)}>1</button>
          {start > 2 && <span>…</span>}
        </>
      )}

      {numbers.map((n) => (
        <button
          key={n}
          className={n === page ? "clicked" : ""}
          onClick={() => setPage(n)}>
          {n}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span>…</span>}
          <button onClick={() => setPage(totalPages)}>{totalPages}</button>
        </>
      )}

      <button
        disabled={page >= totalPages}
        onClick={() => setPage((p) => p + 1)}>
        {">"}
      </button>
      <button
        disabled={page >= totalPages}
        onClick={() => setPage((p) => Math.min(totalPages, p + jump))}>
        {">>>"}
      </button>
    </div>
  );
};

export default Pagination;
