import ReactDOM from 'react-dom/client'
import './style/index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom';
import { AuthWrapper } from './context/auth.context.jsx';



ReactDOM.createRoot(document.getElementById('root')).render(

  <AuthWrapper>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </AuthWrapper>
  
)
