function SCPList({ subjects, loading, onSelect, onAdd }) {
  const classColor = (cls) => {
    if (cls === 'Safe') return '#4caf50'
    if (cls === 'Euclid') return '#ff9800'
    if (cls === 'Keter') return '#f44336'
    if (cls === 'Thaumiel') return '#9c27b0'
    return '#888'
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>Active Containment Files</h2>
        <button className="add-btn" onClick={onAdd}>+ Add New Subject</button>
      </div>
      {loading ? (
        <p className="loading">Accessing secure database...</p>
      ) : (
        <div className="grid">
          {subjects.map((s) => (
            <div key={s.id} className="card" onClick={() => onSelect(s)}>
              <div className="card-top">
                <span className="item-number">{s.item_number}</span>
                <span className="class-badge" style={{ color: classColor(s.object_class) }}>
                  {s.object_class}
                </span>
              </div>
              <p className="card-desc">{s.description.slice(0, 100)}...</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SCPList