// emergencyReducer.js

export const initialState = {
  reports: [],
  loading: false,
  error: null,
};

export function emergencyReducer(state, action) {
  switch (action.type) {

    case "SET_LOADING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "ADD_REPORT":
      return {
        ...state,
        reports: [...state.reports, action.payload],
        loading: false,
      };

    case "SET_REPORTS":
      return {
        ...state,
        reports: action.payload,
        loading: false,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    default:
      return state;
  }
}