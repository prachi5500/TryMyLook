// import React from 'react';

// const RecentScreen = () => {
//   return (
//     <div className="screen">
//       <div className="section-header">
//         <h2>🕐 Recent Looks</h2>
//         <p>Your makeup try-on history</p>
//       </div>
      
//       <div className="recent-list" style={{padding:'20px 20px 20px' , margin:'0'}}>
//         <p className="empty-state">
//           No recent looks yet!
//           <br />
//           <br />
//           Start trying makeup looks and they will appear here in your history.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default RecentScreen;




import React, { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';

const RecentScreen = () => {
  const [recentResults, setRecentResults] = useState([]);

  useEffect(() => {
    const recent = localStorage.getItem('recentMakeupResults');
    if (recent) {
      setRecentResults(JSON.parse(recent));
    }
  }, []);

  const handleDelete = (id) => {
    const updated = recentResults.filter(item => item.id !== id);
    setRecentResults(updated);
    localStorage.setItem('recentMakeupResults', JSON.stringify(updated));
    toast.success('Removed from recent');
  };

  return (
    <div className="screen">
      <div className="section-header">
        <h2>🕐 Recent Looks</h2>
        <p>Your makeup try-on history</p>
      </div>
      
      <div className="recent-list" style={{ padding: '2rem' }}>
        {recentResults.length === 0 ? (
          <p className="empty-state">
            No recent looks yet!
            <br /><br />
            Start trying makeup looks and they will appear here in your history.
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {recentResults.map(result => (
              <div 
                key={result.id}
                style={{
                  background: 'white',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 8px 24px rgba(139, 69, 19, 0.15)',
                  border: '3px solid #F5E6D3'
                }}
              >
                <img 
                  src={result.image} 
                  alt="Recent makeup"
                  style={{
                    width: '100%',
                    height: '250px',
                    objectFit: 'cover'
                  }}
                />
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <div>
                      <p style={{ 
                        fontSize: '0.9rem', 
                        color: '#8D6E63',
                        marginBottom: '0.5rem'
                      }}>
                        {new Date(result.timestamp).toLocaleString()}
                      </p>
                      <p style={{ 
                        fontSize: '1.15rem', 
                        fontWeight: '800',
                        color: '#3E2723',
                        marginBottom: '0.25rem'
                      }}>
                        {result.makeup}
                      </p>
                      <p style={{ 
                        fontSize: '0.95rem', 
                        fontWeight: '600',
                        color: '#8B4513'
                      }}>
                        {result.color} • {result.intensity}% intensity
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(result.id)}
                      style={{
                        background: 'linear-gradient(135deg, #DC143C 0%, #8B0000 100%)',
                        border: 'none',
                        color: 'white',
                        padding: '0.75rem',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s'
                      }}
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentScreen;