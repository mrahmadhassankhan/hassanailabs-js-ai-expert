# Bonus exercise 13: a tiny store

Write `createStore(reducer, state)`, the observer pattern behind many front-end state libraries. It returns
`getState()`, `dispatch(action)` (which sets `state = reducer(state, action)` and calls every listener) and
`subscribe(listener)` (which returns a function that removes the listener). Use it for a chat with the actions
`add` and `clear`. A solution is in `bonus-solution.js`.
