import { createContext, useReducer, ReactNode, Dispatch } from "react";

// 1. Define the shape of a Yojnna item
interface YojnnaItem {
  id: number;
  yojnna : string;
  category : number;
  plannedDate : string;
}

// 2. Define action types
type Action =
   { type: "addYojnna"; payload: YojnnaItem } |
   { type: "removeYojnna"; payload: { id: number } } |
   { type: "updateYojnna"; payload: YojnnaItem };

// 3. Define initial state type
type State = YojnnaItem[];

// 4. Create context type
interface YojnnaContextType {
  state: State;
  dispatch: Dispatch<Action>;
}

// 5. Create the context (with default value as `undefined`)
const YojnnaContext = createContext<YojnnaContextType | undefined>(undefined);

// 6. Initial state
const initialState: State = [];

// 7. Reducer function
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "addYojnna":
      return [...state, action.payload];
    case "removeYojnna":
      return state.filter((item) => item.id !== action.payload.id);
    case "updateYojnna":
      return state.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload } : item
      );
    default:
      return state;
  }
};

// 8. Provider component
interface ProviderProps {
  children: ReactNode;
}

export const YojnnaProvider = ({ children }: ProviderProps) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <YojnnaContext.Provider value={{ state, dispatch }}>
      {children}
    </YojnnaContext.Provider>
  );
};

export default YojnnaContext;
