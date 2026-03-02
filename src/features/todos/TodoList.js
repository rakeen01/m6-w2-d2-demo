import React from 'react'
import { useSelector } from 'react-redux'
import TodoListItem from './TodoListItem'

import { selectFilteredTodoIds } from './todosSlice'

const TodoList = () => {
  const visibleTodoIds = useSelector(selectFilteredTodoIds)
  const fetchState = useSelector((state) => state.todos.status)

  if (fetchState === 'loading') {
    return (
      <div className="todo-list">
        <div className="loader" />
      </div>
    )
  }

  const todoItems = visibleTodoIds.map((todoId) => (
    <TodoListItem key={todoId} id={todoId} />
  ))

  return <ul className="todo-list">{todoItems}</ul>
}

export default TodoList
