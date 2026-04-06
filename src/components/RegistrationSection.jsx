export default function RegistrationSection({
  form,
  onFormChange,
  onSubmit,
  progress,
  previewText,
  successMessage,
  onCloseSuccess
}) {
  return (
    <section id="register" className="reveal">
      <div className="card registration-card">
        <div className="section-header">
          <span className="eyebrow">Team registration</span>
          <h2>Join the next campus challenge</h2>
        </div>
        <form onSubmit={onSubmit} className="form-grid">
          <input
            name="college"
            type="text"
            placeholder="College Name"
            value={form.college}
            onChange={onFormChange}
            required
          />
          <input
            name="teamName"
            type="text"
            placeholder="Team Name"
            value={form.teamName}
            onChange={onFormChange}
            required
          />
          <input
            name="leader"
            type="text"
            placeholder="Team Leader Name"
            value={form.leader}
            onChange={onFormChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={onFormChange}
            required
          />
          <input
            name="members"
            type="number"
            min="1"
            max="5"
            placeholder="Members (1–5)"
            value={form.members}
            onChange={onFormChange}
            required
          />
          <textarea
            name="memberNames"
            placeholder="Member names (comma separated)"
            value={form.memberNames}
            onChange={onFormChange}
          />
          <div className="progress">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
          <button type="submit" className="btn btn-full">
            Register Team
          </button>
        </form>
        {previewText}
        {successMessage && (
          <div className="success-box">
            <h3>Success</h3>
            <p>{successMessage}</p>
            <button className="btn btn-small" onClick={onCloseSuccess}>
              Close
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
