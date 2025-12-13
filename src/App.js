import './App.css';
import AppRoutes from './AppRoutes';
import Sidebar from './components/sidebar';
import Dashboard from './pages/admin/dashboard';
import ForgetPassword from './pages/auth/forgetPassword';
import Login from './pages/auth/login';

function App() {
  return (
    <>
      <AppRoutes />
      {/* <Login/> */}
      {/* <ForgetPassword/> */}
      {/* <Sidebar/> */}
      {/* <Dashboard/> */}
    </>
  );
}

export default App;
