function SCPDetail({ subject, onDelete, onEdit }) {
  const classColor = (cls) => {
    if (cls === 'Safe') return '#4caf50'
    if (cls === 'Euclid') return '#ff9800'
    if (cls === 'Keter') return '#f44336'
    if (cls === 'Thaumiel') return '#9c27b0'
    return '#888'
  }

  return (
    <div className="detail-container">
      <div className="detail-header">
        <h2>{subject.item_number}</h2>
        <span className="class-badge large" style={{ color: classColor(subject.object_class) }}>
          Object Class: {subject.object_class}
        </span>
      </div>

      <div className="detail-section">
        <h3>▸ Description</h3>
        <p>{subject.description}</p>
      </div>

      <div className="detail-section">
        <h3>▸ Special Containment Procedures</h3>
        <p>{subject.containment}</p>
      </div>

      <div className="detail-actions">
        <button className="edit-btn" onClick={onEdit}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(subject.id)}>Delete</button>
      </div>
    </div>
  )
}

export default SCPDetail