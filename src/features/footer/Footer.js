import React from 'react'
import { useSelector, useDispatch } from 'react-redux'

import { availableColors, capitalize } from '../filters/colors'
import {
  StatusFilters,
  colorFilterChanged,
  statusFilterChanged,
} from '../filters/filtersSlice'
import {
  completedTodosCleared,
  allTodosCompleted,
  selectTodos,
} from '../todos/todosSlice'

const RemainingTodos = ({ count }) => {
  const itemLabel = count === 1 ? 'item' : 'items'

  return (
    <div className="todo-count">
      <h5>Tasks Left</h5>
      <strong>{count}</strong> {itemLabel} left
    </div>
  )
}

const StatusFilter = ({ value: status, onChange }) => {
  const filterButtons = Object.keys(StatusFilters).map((label) => {
    const filterValue = StatusFilters[label]
    const handleClick = () => onChange(filterValue)
    const className = filterValue === status ? 'selected' : ''

    return (
      <li key={filterValue}>
        <button className={className} onClick={handleClick}>
          {label}
        </button>
      </li>
    )
  })

  return (
    <div className="filters statusFilters">
      <h5>Filter by Status</h5>
      <ul>{filterButtons}</ul>
    </div>
  )
}

const ColorFilters = ({ value: colors, onChange }) => {
  const colorToggles = availableColors.map((colorName) => {
    const checked = colors.includes(colorName)
    const handleChange = () => {
      const changeType = checked ? 'removed' : 'added'
      onChange(colorName, changeType)
    }

    return (
      <label key={colorName}>
        <input
          type="checkbox"
          name={colorName}
          checked={checked}
          onChange={handleChange}
        />
        <span
          className="color-block"
          style={{
            backgroundColor: colorName,
          }}
        ></span>
        {capitalize(colorName)}
      </label>
    )
  })

  return (
    <div className="filters colorFilters">
      <h5>Filter by Color</h5>
      <form className="colorSelection">{colorToggles}</form>
    </div>
  )
}

const Footer = () => {
  const dispatch = useDispatch()

  const remainingCount = useSelector((state) => {
    const openTodos = selectTodos(state).filter((todo) => !todo.completed)
    return openTodos.length
  })

  const { status, colors } = useSelector((state) => state.filters)

  const onMarkCompletedClicked = () => dispatch(allTodosCompleted())
  const onClearCompletedClicked = () => dispatch(completedTodosCleared())

  const onColorChange = (color, changeType) =>
    dispatch(colorFilterChanged(color, changeType))

  const onStatusChange = (status) => dispatch(statusFilterChanged(status))

  return (
    <footer className="footer">
      <div className="actions">
        <h5>Actions</h5>
        <button className="button" onClick={onMarkCompletedClicked}>
          Complete All
        </button>
        <button className="button" onClick={onClearCompletedClicked}>
          Clear Completed
        </button>
      </div>

      <RemainingTodos count={remainingCount} />
      <StatusFilter value={status} onChange={onStatusChange} />
      <ColorFilters value={colors} onChange={onColorChange} />
    </footer>
  )
}

export default Footer
