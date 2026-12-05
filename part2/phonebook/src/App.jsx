import { useState, useEffect } from 'react'
import personService from './services/persons'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    personService.getAll().then((initialPersons) => setPersons(initialPersons))
  }, [])

  const showMessage = (message, type = 'success') => {
    setNotification({ message, type })
    setTimeout(() => setNotification(null), 4000)
  }

  const addPerson = (event) => {
    event.preventDefault()
    const existing = persons.find(
      (p) => p.name.toLowerCase() === newName.trim().toLowerCase()
    )

    if (existing) {
      const ok = window.confirm(
        `${existing.name} is already added to phonebook, replace the old number with a new one?`
      )
      if (!ok) return

      const updated = { ...existing, number: newNumber }
      personService
        .update(existing.id, updated)
        .then((returned) => {
          setPersons(persons.map((p) => (p.id !== existing.id ? p : returned)))
          setNewName('')
          setNewNumber('')
          showMessage(`Updated ${returned.name}`)
        })
        .catch(() => {
          showMessage(
            `Information of ${existing.name} has already been removed from server`,
            'error'
          )
          setPersons(persons.filter((p) => p.id !== existing.id))
        })
      return
    }

    const personObj = { name: newName.trim(), number: newNumber.trim() }
    personService.create(personObj).then((returned) => {
      setPersons(persons.concat(returned))
      setNewName('')
      setNewNumber('')
      showMessage(`Added ${returned.name}`)
    })
  }

  const handleDelete = (person) => {
    if (!window.confirm(`Delete ${person.name}?`)) return
    personService
      .remove(person.id)
      .then(() => {
        setPersons(persons.filter((p) => p.id !== person.id))
        showMessage(`Deleted ${person.name}`)
      })
      .catch(() => {
        showMessage(
          `Information of ${person.name} has already been removed from server`,
          'error'
        )
        setPersons(persons.filter((p) => p.id !== person.id))
      })
  }

  const filteredPersons = persons.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification notification={notification} />
      <Filter filter={filter} onChange={(e) => setFilter(e.target.value)} />

      <h3>Add a new</h3>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        onNameChange={(e) => setNewName(e.target.value)}
        newNumber={newNumber}
        onNumberChange={(e) => setNewNumber(e.target.value)}
      />

      <h3>Numbers</h3>
      <Persons persons={filteredPersons} onDelete={handleDelete} />
    </div>
  )
}

export default App
