import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

import { saveNewTodo } from '../todos/todosSlice'

const Header = () => {
  const [draftText, setDraftText] = useState('')
  const [requestState, setRequestState] = useState('idle')
  const dispatch = useDispatch()

  const handleChange = ({ target }) => setDraftText(target.value)

  const handleKeyDown = async ({ key }) => {
    const nextTodoText = draftText.trim()

    if (key === 'Enter' && nextTodoText) {
      setRequestState('loading')
      await dispatch(saveNewTodo(nextTodoText))
      setDraftText('')
      setRequestState('idle')
    }
  }

  const isSaving = requestState === 'loading'
  const placeholderText = isSaving ? '' : 'Add your next task'
  const loadingIndicator = isSaving ? <div className="loader" /> : null

  return (
    <header className="header">
      <input
        className="new-todo"
        placeholder={placeholderText}
        value={draftText}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={isSaving}
      />
      {loadingIndicator}
    </header>
  )
}

export default Header
