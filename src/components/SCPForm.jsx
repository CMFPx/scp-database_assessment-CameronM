import { useState } from 'react'

function SCPForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    initial || { item_number: '', object_class: '', description: '', containment: '' }
  )

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit() {
    if (!form.item_number || !form.object_class || !form.description || !form.containment) {
      alert('All fields are required.')
      return
    }
    onSubmit(form)
  }

  return (
    <div className="form-container">
      <h2>{initial ? 'Edit Subject' : 'New Containment File'}</h2>

      <label>Item Number</label>
      <input name="item_number" value={form.item_number} onChange={handleChange} placeholder="e.g. SCP-001" />

      <label>Object Class</label>
      <select name="object_class" value={form.object_class} onChange={handleChange}>
        <option value="">-- Select Class --</option>
        <option value="Safe">Safe</option>
        <option value="Euclid">Euclid</option>
        <option value="Keter">Keter</option>
        <option value="Thaumiel">Thaumiel</option>
      </select>

      <label>Description</label>
      <textarea name="description" value={form.description} onChange={handleChange} rows={4} placeholder="Describe the subject..." />

      <label>Containment Procedures</label>
      <textarea name="containment" value={form.containment} onChange={handleChange} rows={4} placeholder="Describe containment procedures..." />

      <div className="form-actions">
        <button className="add-btn" onClick={handleSubmit}>{initial ? 'Save Changes' : 'Create File'}</button>
        <button className="back-btn" onClick={onCancel}>Cancel</button>
      </div>
    </div>
  )
}

export default SCPForm