import React, { useEffect, useState } from "react";
import { apiClient } from "../api/client";

export default function ModulePage({ title, endpoint, fields, transform = (x) => x }) {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");

  async function loadRows() {
    try {
      const res = await apiClient.get(endpoint);
      setRows(res.data);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load data");
    }
  }

  useEffect(() => {
    loadRows();
  }, [endpoint]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const cleaned = Object.fromEntries(
        Object.entries(form).filter(([, value]) => value !== "" && value !== undefined)
      );
      await apiClient.post(endpoint, transform(cleaned));
      setForm({});
      loadRows();
    } catch (err) {
      setError(err?.response?.data?.detail || "Save failed");
    }
  };

  return (
    <div>
      <h4 className="mb-3">{title}</h4>
      {error ? <div className="alert alert-danger py-2">{error}</div> : null}

      <form className="card p-3 mb-3" onSubmit={onSubmit}>
        <div className="row g-2">
          {fields.map((f) => (
            <div className="col-md-4" key={f.name}>
              <label className="form-label mb-1">{f.label}</label>
              <input
                type={f.type || "text"}
                className="form-control"
                value={form[f.name] ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    [f.name]:
                      f.type === "number"
                        ? e.target.value === ""
                          ? ""
                          : Number(e.target.value)
                        : e.target.value,
                  })
                }
                required={f.required !== false}
              />
            </div>
          ))}
        </div>
        <div className="mt-3">
          <button className="btn btn-primary btn-sm">Create</button>
        </div>
      </form>

      <div className="table-responsive card p-2">
        <table className="table table-sm align-middle mb-0">
          <thead>
            <tr>
              <th>ID</th>
              {fields.map((f) => (
                <th key={f.name}>{f.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                {fields.map((f) => (
                  <td key={`${r.id}-${f.name}`}>{String(r[f.name] ?? "")}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
