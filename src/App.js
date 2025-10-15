// import React, { useState, useEffect } from 'react';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// // Import all pages
// import WelcomeScreen from './pages/WelcomeScreen';
// import SignUpScreen from './pages/SignUpScreen';
// import LoginScreen from './pages/LoginScreen';
// import HomeScreen from './pages/HomeScreen';
// import MakeupScreen from './pages/MakeupScreen';
// import SavedLooksScreen from './pages/SavedLooksScreen';
// import RecentScreen from './pages/RecentScreen';
// import ProfileScreen from './pages/ProfileScreen';

// // Import components
// import BottomNav from './components/BottomNav';

// // Import styles
// import './App.css';

// function App() {
//   // State management
//   const [currentScreen, setCurrentScreen] = useState('welcome');
//   const [userData, setUserData] = useState(null);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // Load saved user data from localStorage on mount
//   useEffect(() => {
//     const savedUser = localStorage.getItem('tryMyLookUser');
//     const savedLoginStatus = localStorage.getItem('tryMyLookLoggedIn');
    
//     if (savedUser && savedLoginStatus === 'true') {
//       setUserData(JSON.parse(savedUser));
//       setIsLoggedIn(true);
//       setCurrentScreen('home');
//     } else {
//       // If no saved data, show welcome screen
//       setCurrentScreen('welcome');
//     }
//   }, []);

//   // Handle Sign Up
//   const handleSignUp = (data) => {
//     setUserData(data);
//     localStorage.setItem('tryMyLookUser', JSON.stringify(data));
//   };

//   // Handle Login
//   const handleLogin = (data) => {
//     setIsLoggedIn(true);
//     localStorage.setItem('tryMyLookLoggedIn', 'true');
    
//     if (!userData) {
//       setUserData(data);
//       localStorage.setItem('tryMyLookUser', JSON.stringify(data));
//     }
//   };

//   // Handle Logout
//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     setCurrentScreen('welcome');
//     localStorage.removeItem('tryMyLookLoggedIn');
//   };

//   // Determine if bottom nav should be shown
//   const showBottomNav = isLoggedIn && 
//     ['home', 'saved', 'recent', 'profile', 'makeup'].includes(currentScreen);

//   return (
//     <div className="app-container">
//       {/* Render appropriate screen based on currentScreen state */}
      
//       {currentScreen === 'welcome' && !isLoggedIn && (
//         <WelcomeScreen onNavigate={setCurrentScreen} />
//       )}
      
//       {currentScreen === 'signup' && (
//         <SignUpScreen 
//           onNavigate={setCurrentScreen} 
//           onSignUp={handleSignUp} 
//         />
//       )}
      
//       {currentScreen === 'login' && (
//         <LoginScreen 
//           onNavigate={setCurrentScreen} 
//           onLogin={handleLogin} 
//         />
//       )}
      
//       {currentScreen === 'home' && isLoggedIn && (
//         <HomeScreen 
//           onNavigate={setCurrentScreen} 
//           userData={userData} 
//         />
//       )}
      
//       {currentScreen === 'makeup' && isLoggedIn && (
//         <MakeupScreen />
//       )}
      
//       {currentScreen === 'saved' && isLoggedIn && (
//         <SavedLooksScreen />
//       )}
      
//       {currentScreen === 'recent' && isLoggedIn && (
//         <RecentScreen />
//       )}
      
//       {currentScreen === 'profile' && isLoggedIn && (
//         <ProfileScreen 
//           userData={userData} 
//           onLogout={handleLogout} 
//         />
//       )}

//       {/* Bottom Navigation - Only show when logged in */}
//       {showBottomNav && (
//         <BottomNav 
//           active={currentScreen} 
//           onNavigate={setCurrentScreen} 
//         />
//       )}

//       {/* Toast Notifications Container */}
//       <ToastContainer
//         position="top-center"
//         autoClose={3000}
//         hideProgressBar={false}
//         newestOnTop
//         closeOnClick
//         rtl={false}
//         pauseOnFocusLoss
//         draggable
//         pauseOnHover
//         theme="light"
//         toastStyle={{
//           background: 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)',
//           color: 'white',
//           fontWeight: '600',
//           borderRadius: '12px'
//         }}
//       />
//     </div>
//   );
// }

// export default App;




import React, { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import all pages
import WelcomeScreen from './pages/WelcomeScreen';
import SignUpScreen from './pages/SignUpScreen';
import LoginScreen from './pages/LoginScreen';
import HomeScreen from './pages/HomeScreen';
import MakeupScreen from './pages/MakeupScreen';
import SavedLooksScreen from './pages/SavedLooksScreen';
import RecentScreen from './pages/RecentScreen';
import ProfileScreen from './pages/ProfileScreen';

// Import components
import BottomNav from './components/BottomNav';

// Import styles
import './App.css';

function App() {
  // State management
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [userData, setUserData] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Load saved user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('tryMyLookUser');
    const savedLoginStatus = localStorage.getItem('tryMyLookLoggedIn');
    
    if (savedUser && savedLoginStatus === 'true') {
      setUserData(JSON.parse(savedUser));
      setIsLoggedIn(true);
      setCurrentScreen('home');
    }
    // If no saved data, currentScreen stays 'welcome' (initial state)
  }, []);

  // Handle Sign Up
  const handleSignUp = (data) => {
    setUserData(data);
    localStorage.setItem('tryMyLookUser', JSON.stringify(data));
  };

  // Handle Login
  const handleLogin = (data) => {
    setIsLoggedIn(true);
    localStorage.setItem('tryMyLookLoggedIn', 'true');
    
    if (!userData) {
      setUserData(data);
      localStorage.setItem('tryMyLookUser', JSON.stringify(data));
    }
  };

  // Handle Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('welcome');
    localStorage.removeItem('tryMyLookLoggedIn');
  };

  // Determine if bottom nav should be shown
  const showBottomNav = isLoggedIn && 
    ['home', 'saved', 'recent', 'profile', 'makeup'].includes(currentScreen);

  return (
    <div className="app-container">
      {/* Render appropriate screen based on currentScreen state */}
      
      {currentScreen === 'welcome' && !isLoggedIn && (
        <WelcomeScreen onNavigate={setCurrentScreen} />
      )}
      
      {currentScreen === 'signup' && (
        <SignUpScreen 
          onNavigate={setCurrentScreen} 
          onSignUp={handleSignUp} 
        />
      )}
      
      {currentScreen === 'login' && (
        <LoginScreen 
          onNavigate={setCurrentScreen} 
          onLogin={handleLogin} 
        />
      )}
      
      {currentScreen === 'home' && isLoggedIn && (
        <HomeScreen 
          onNavigate={setCurrentScreen} 
          userData={userData} 
        />
      )}
      
      {currentScreen === 'makeup' && isLoggedIn && (
        <MakeupScreen />
      )}
      
      {currentScreen === 'saved' && isLoggedIn && (
        <SavedLooksScreen onNavigate={setCurrentScreen} />
      )}
      
      {currentScreen === 'recent' && isLoggedIn && (
        <RecentScreen />
      )}
      
      {currentScreen === 'profile' && isLoggedIn && (
        <ProfileScreen 
          userData={userData} 
          onLogout={handleLogout} 
        />
      )}

      {/* Bottom Navigation - Only show when logged in */}
      {showBottomNav && (
        <BottomNav 
          active={currentScreen} 
          onNavigate={setCurrentScreen} 
        />
      )}

      {/* Toast Notifications Container */}
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastStyle={{
          background: 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)',
          color: 'white',
          fontWeight: '600',
          borderRadius: '12px'
        }}
      />
    </div>
  );
}

export default App;