import { createStore, action } from "easy-peasy";

const store = createStore({
  count: 0,

  increment: action((state) => {
    state.count += 1;
  }),

  decrement: action((state) => {
    state.count -= 1;
  }),

  reset: action((state) => {
    state.count = 0;
  }),
});

export default store;