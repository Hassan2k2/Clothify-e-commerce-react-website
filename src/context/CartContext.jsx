import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartStateContext = createContext();
const CartDispatchContext = createContext();

const initialState = {
  items: JSON.parse(localStorage.getItem('cart_items') || '[]'),
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
  // Check if the same product with the same size already exists
  const existing = state.items.find(
    i => i.id === action.payload.id && i.size === action.payload.size
  );

  if (existing) {
    return {
      ...state,
      items: state.items.map(i =>
        i.id === action.payload.id && i.size === action.payload.size
          ? { ...i, qty: i.qty + action.payload.qty }
          : i
      ),
    };
  }

  // If not, add as a new item
  return { ...state, items: [...state.items, { ...action.payload }] };
}

    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    case 'UPDATE_QTY':
      return { ...state, items: state.items.map(i => i.id === action.payload.id ? { ...i, qty: action.payload.qty } : i) };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      throw new Error('Unknown action ' + action.type);
  }
}

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('cart_items', JSON.stringify(state.items));
  }, [state.items]);

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>
        {children}
      </CartStateContext.Provider>
    </CartDispatchContext.Provider>
  );
};

export const useCart = () => useContext(CartStateContext);
export const useDispatchCart = () => useContext(CartDispatchContext);
