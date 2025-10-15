// import React from 'react';
// import { UserCircle, Phone, Mail, MapPin, Briefcase, LogOut } from 'lucide-react';
// import { toast } from 'react-toastify';

// const ProfileScreen = ({ userData, onLogout }) => {
//   const handleLogout = () => {
//     toast.success('Logged out successfully! Come back soon 👋');
//     onLogout();
//   };

//   return (
//     <div className="screen">
//       <div className="profile-header">
//         <UserCircle size={100} />
//         <h2>{userData?.fullName || 'User Name'}</h2>
//         <p>{userData?.email || 'user@example.com'}</p>
//       </div>

//       <div className="profile-info">
//         <div className="info-item">
//           <Phone size={22} />
//           <div>
//             <small style={{ color: '#8B4513', fontWeight: '600' }}>Phone</small>
//             <p style={{ margin: 0 }}>{userData?.phone || 'Not provided'}</p>
//           </div>
//         </div>

//         <div className="info-item">
//           <Mail size={22} />
//           <div>
//             <small style={{ color: '#8B4513', fontWeight: '600' }}>Email</small>
//             <p style={{ margin: 0 }}>{userData?.email || 'Not provided'}</p>
//           </div>
//         </div>

//         <div className="info-item">
//           <MapPin size={22} />
//           <div>
//             <small style={{ color: '#8B4513', fontWeight: '600' }}>City</small>
//             <p style={{ margin: 0 }}>{userData?.city ? userData.city.charAt(0).toUpperCase() + userData.city.slice(1) : 'Not provided'}</p>
//           </div>
//         </div>

//         <div className="info-item">
//           <Briefcase size={22} />
//           <div>
//             <small style={{ color: '#8B4513', fontWeight: '600' }}>Profession</small>
//             <p style={{ margin: 0 }}>{userData?.profession || 'Not provided'}</p>
//           </div>
//         </div>
//       </div>

//       <button className="btn-logout" onClick={handleLogout} style={{ maxWidth: '200px', margin: '2rem auto 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
//         <LogOut size={22} />
//         Logout
//       </button>
//     </div>
//   );
// };

// export default ProfileScreen;


import React from 'react';
import { UserCircle, Phone, Mail, MapPin, Briefcase, LogOut, Edit } from 'lucide-react';
import { toast } from 'react-toastify';

const ProfileScreen = ({ userData, onLogout }) => {
  const handleLogout = () => {
    toast.success('Logged out successfully! Come back soon 👋');
    onLogout();
  };

  return (
    <div className="screen">
      <div className="profile-header">
        <UserCircle size={100} />
        <h2>{userData?.fullName || 'User Name'}</h2>
        <p>{userData?.email || 'user@example.com'}</p>
      </div>

      <div className="profile-info">
        <div className="profile-section-title">
          <h3 style={{paddingBottom:'20px'}}>Personal Information</h3>
        </div>
        <hr />


        <div className="info-item"  >
          <div className="info-icon">
            <Phone size={22} />
          </div>
          <div className="info-content">
            <p className="info-label"  >Phone Number</p>
            <p className="info-value">{userData?.phone || 'Not provided'}</p>
          </div>
        </div>
        <hr />


        <div className="info-item">
          <div className="info-icon">
            <Mail size={22} />
          </div>
          <div className="info-content">
            <p className="info-label">Email Address</p>
            <p className="info-value">{userData?.email || 'Not provided'}</p>
          </div>
        </div>
        <hr />

        <div className="info-item">
          <div className="info-icon">
            <MapPin size={22} />
          </div>
          <div className="info-content">
            <p className="info-label">City</p>
            <p className="info-value">
              {userData?.city ? userData.city.charAt(0).toUpperCase() + userData.city.slice(1) : 'Not provided'}
            </p>
          </div>
        </div>
        <hr />


        <div className="info-item">
          <div className="info-icon">
            <Briefcase size={22} />
          </div>
          <div className="info-content">
            <p className="info-label">Profession</p>
            <p className="info-value">{userData?.profession || 'Not provided'}</p>
          </div>
        </div>
        <hr />


        <div className="profile-section-title" style={{ marginTop: '2rem' }}>
          <h3 style={{paddingBottom:'20px'}}>Account Actions</h3>
        </div>

        <button 
          className="profile-action-btn edit-btn"
          onClick={() => toast.info('Edit profile feature coming soon!')}
          style={{padding: '5px', 
             background: 'transparent',
            color:'black',
            borderRadius:'12px',
            fontSize:'1.2rem',

          }}
        >
          <Edit size={22} />
          <span style={{padding:'3px  5px',}}>Edit Profile</span>
        </button>

        <button className="profile-action-btn logout-btn" onClick={handleLogout}
        style={{padding: '5px', 
             background: 'transparent',
            color:'black',
            borderRadius:'12px',
            fontSize:'1.2rem',
            marginLeft:'10px',
            paddingLeft:'10px',
            paddingRight:'15px',
            fontWeight:'500',

          }}>
          <LogOut size={22} />
          <span style={{padding:'3px  5px'}}>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;