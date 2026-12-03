import ReactDOM from 'react-dom/client'
import './style/index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { AuthWrapper } from './context/auth.context.jsx';
import { ShotsProvider } from "./context/shots.context.jsx";


ReactDOM.createRoot(document.getElementById('root')).render(

  <AuthWrapper>
  <ShotsProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </ShotsProvider>
</AuthWrapper>
  
)
