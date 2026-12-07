import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { persistor } from "./store";
import { PersistGate } from 'redux-persist/integration/react';
import appStore from './store';
import { Provider } from 'react-redux';
const container = document.getElementById('root')

if (container) {
  const root = createRoot(container)

  root.render(
    <Provider store={appStore}>
    <PersistGate loading={null} persistor={persistor}>
      <App />
    </PersistGate>  
    </Provider>
  )
} else {
  throw new Error(
    "Root element with ID 'root' was not found in the document. Ensure there is a corresponding HTML element with the ID 'root' in your HTML file.",
  )
}