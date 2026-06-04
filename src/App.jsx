import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import SCPList from './components/SCPList'
import SCPDetail from './components/SCPDetail'
import SCPForm from './components/SCPForm'
import './App.css'

function App() {
  const [subjects, setSubjects] = useState([])
  const [view, setView] = useState('list')
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSubjects()
  }, [])

  async function fetchSubjects() {
    setLoading(true)
    const { data, error } = await supabase
      .from('scp_subjects')
      .select('*')
      .order('id', { ascending: true })
    if (!error) setSubjects(data)
    setLoading(false)
  }

  async function handleCreate(form) {
    await supabase.from('scp_subjects').insert([form])
    fetchSubjects()
    setView('list')
  }

  async function handleUpdate(id, form) {
    await supabase.from('scp_subjects').update(form).eq('id', id)
    fetchSubjects()
    setView('list')
  }

  async function handleDelete(id) {
    await supabase.from('scp_subjects').delete().eq('id', id)
    fetchSubjects()
    setView('list')
  }

  return (
    <div className="app">
      <header>
        <h1>⚠ SCP Foundation Database</h1>
        <p className="subtitle">Secure. Contain. Protect.</p>
        {view !== 'list' && (
          <button className="back-btn" onClick={() => setView('list')}>← Back to Database</button>
        )}
      </header>

      <main>
        {view === 'list' && (
          <SCPList
            subjects={subjects}
            loading={loading}
            onSelect={(s) => { setSelected(s); setView('detail') }}
            onAdd={() => setView('add')}
          />
        )}
        {view === 'add' && (
          <SCPForm onSubmit={handleCreate} onCancel={() => setView('list')} />
        )}
        {view === 'detail' && selected && (
          <SCPDetail
            subject={selected}
            onDelete={handleDelete}
            onEdit={() => setView('edit')}
          />
        )}
        {view === 'edit' && selected && (
          <SCPForm
            initial={selected}
            onSubmit={(form) => handleUpdate(selected.id, form)}
            onCancel={() => setView('detail')}
          />
        )}
      </main>
    </div>
  )
}

export default App
