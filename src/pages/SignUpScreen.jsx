import React, { useState } from 'react';
import { User, MapPin, Image, Briefcase, Phone, Mail, Sparkles } from 'lucide-react';
import Header from '../components/Header';
import { toast } from 'react-toastify';

const SignUpScreen = ({ onNavigate, onSignUp }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    city: '',
    studioName: '',
    profession: '',
    phone: '',
    email: '',
    skinTone: '',
    gender: '',
    age: ''
  });

  const handleSubmit = () => {
    // Validation
    if (!formData.fullName || !formData.phone || !formData.email) {
      toast.error('Please fill all required fields (*)');
      return;
    }

    if (formData.phone.length < 10) {
      toast.error('Please enter valid 10 digit phone number');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter valid email address');
      return;
    }

    onSignUp(formData);
    toast.success('Account created successfully!');
    onNavigate('login');
  };

  return (
    <div className="screen gradient-bg">
      <div className="floating-squares">
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
        <div className="floating-square"></div>
      </div>
      <Header title="Create Account" onBack={() => onNavigate('welcome')} />

      <div className="form-container">
        <div className="input-group">
          <User size={20} className="input-icon" />
          <input
            type="text"
            placeholder="Full Name *"
            value={formData.fullName}
            onChange={(e) => setFormData({...formData, fullName: e.target.value})}
          />
        </div>

        <div className="input-group">
          <MapPin size={20} className="input-icon" />
          <input
            type="text"
            list="cities"
            placeholder="Select or Type Your City *"
            value={formData.city}
            onChange={(e) => setFormData({...formData, city: e.target.value})}
          />
          <datalist id="cities">
            {/* Metro Cities */}
            <option value="Mumbai" />
            <option value="Delhi" />
            <option value="Bangalore" />
            <option value="Hyderabad" />
            <option value="Chennai" />
            <option value="Kolkata" />
            <option value="Pune" />
            <option value="Ahmedabad" />
            
            {/* Tier 1 Cities */}
            <option value="Jaipur" />
            <option value="Lucknow" />
            <option value="Kanpur" />
            <option value="Nagpur" />
            <option value="Indore" />
            <option value="Thane" />
            <option value="Bhopal" />
            <option value="Visakhapatnam" />
            <option value="Pimpri-Chinchwad" />
            <option value="Patna" />
            <option value="Vadodara" />
            <option value="Ghaziabad" />
            <option value="Ludhiana" />
            <option value="Agra" />
            <option value="Nashik" />
            <option value="Faridabad" />
            <option value="Meerut" />
            <option value="Rajkot" />
            <option value="Varanasi" />
            <option value="Srinagar" />
            <option value="Amritsar" />
            <option value="Allahabad" />
            <option value="Ranchi" />
            <option value="Howrah" />
            <option value="Coimbatore" />
            <option value="Jabalpur" />
            <option value="Gwalior" />
            <option value="Vijayawada" />
            <option value="Jodhpur" />
            <option value="Madurai" />
            <option value="Raipur" />
            <option value="Kota" />
            <option value="Chandigarh" />
            <option value="Guwahati" />
            <option value="Solapur" />
            <option value="Hubli-Dharwad" />
            <option value="Mysore" />
            <option value="Tiruchirappalli" />
            <option value="Bareilly" />
            <option value="Aligarh" />
            <option value="Tiruppur" />
            <option value="Moradabad" />
            <option value="Jalandhar" />
            <option value="Bhubaneswar" />
            <option value="Salem" />
            <option value="Warangal" />
            <option value="Mira-Bhayandar" />
            <option value="Thiruvananthapuram" />
            <option value="Bhiwandi" />
            <option value="Saharanpur" />
            <option value="Guntur" />
            <option value="Amravati" />
            <option value="Bikaner" />
            <option value="Noida" />
            <option value="Jamshedpur" />
            <option value="Bhilai" />
            <option value="Cuttack" />
            <option value="Firozabad" />
            <option value="Kochi" />
            <option value="Nellore" />
            <option value="Bhavnagar" />
            <option value="Dehradun" />
            <option value="Durgapur" />
            <option value="Asansol" />
            <option value="Rourkela" />
            <option value="Nanded" />
            <option value="Kolhapur" />
            <option value="Ajmer" />
            <option value="Akola" />
            <option value="Gulbarga" />
            <option value="Jamnagar" />
            <option value="Ujjain" />
            <option value="Loni" />
            <option value="Siliguri" />
            <option value="Jhansi" />
            <option value="Ulhasnagar" />
            <option value="Jammu" />
            <option value="Sangli-Miraj" />
            <option value="Mangalore" />
            <option value="Erode" />
            <option value="Belgaum" />
            <option value="Ambattur" />
            <option value="Tirunelveli" />
            <option value="Malegaon" />
            <option value="Gaya" />
            <option value="Jalgaon" />
            <option value="Udaipur" />
            <option value="Maheshtala" />
            <option value="Davanagere" />
            <option value="Kozhikode" />
            <option value="Kurnool" />
            <option value="Rajpur Sonarpur" />
            <option value="Rajahmundry" />
            <option value="Bokaro" />
            <option value="South Dumdum" />
            <option value="Bellary" />
            <option value="Patiala" />
            <option value="Gopalpur" />
            <option value="Agartala" />
            <option value="Bhagalpur" />
            <option value="Muzaffarnagar" />
            <option value="Bhatpara" />
            <option value="Panihati" />
            <option value="Latur" />
            <option value="Dhanbad" />
            <option value="Rohtak" />
            <option value="Korba" />
            <option value="Bhilwara" />
            <option value="Berhampur" />
            <option value="Muzaffarpur" />
            <option value="Ahmednagar" />
            <option value="Mathura" />
            <option value="Kollam" />
            <option value="Avadi" />
            <option value="Kadapa" />
            <option value="Kamarhati" />
            <option value="Sambalpur" />
            <option value="Bilaspur" />
            <option value="Shahjahanpur" />
            <option value="Satara" />
            <option value="Bijapur" />
            <option value="Rampur" />
            <option value="Shivamogga" />
            <option value="Chandrapur" />
            <option value="Junagadh" />
            <option value="Thrissur" />
            <option value="Alwar" />
            <option value="Bardhaman" />
            <option value="Kulti" />
            <option value="Kakinada" />
            <option value="Nizamabad" />
            <option value="Parbhani" />
            <option value="Tumkur" />
            <option value="Khammam" />
            <option value="Ozhukarai" />
            <option value="Bihar Sharif" />
            <option value="Panipat" />
            <option value="Darbhanga" />
            <option value="Bally" />
            <option value="Aizawl" />
            <option value="Dewas" />
            <option value="Ichalkaranji" />
            <option value="Karnal" />
            <option value="Bathinda" />
            <option value="Jalna" />
            <option value="Eluru" />
            <option value="Kirari Suleman Nagar" />
            <option value="Barasat" />
            <option value="Purnia" />
            <option value="Satna" />
            <option value="Mau" />
            <option value="Sonipat" />
            <option value="Farrukhabad" />
            <option value="Sagar" />
            <option value="Rourkela" />
            <option value="Durg" />
            <option value="Imphal" />
            <option value="Ratlam" />
            <option value="Hapur" />
            <option value="Arrah" />
            <option value="Karimnagar" />
            <option value="Anantapur" />
            <option value="Etawah" />
            <option value="Ambernath" />
            <option value="North Dumdum" />
            <option value="Bharatpur" />
            <option value="Begusarai" />
            <option value="New Delhi" />
            <option value="Gandhidham" />
            <option value="Baranagar" />
            <option value="Tiruvottiyur" />
            <option value="Puducherry" />
            <option value="Sikar" />
            <option value="Thoothukudi" />
            <option value="Raurkela Industrial Township" />
            <option value="Sri Ganganagar" />
            <option value="Karawal Nagar" />
            <option value="Mango" />
            <option value="Thanjavur" />
            <option value="Bulandshahr" />
            <option value="Uluberia" />
            <option value="Katni" />
            <option value="Sambhal" />
            <option value="Singrauli" />
            <option value="Nadiad" />
            <option value="Secunderabad" />
            <option value="Naihati" />
            <option value="Yamunanagar" />
            <option value="Bidhan Nagar" />
            <option value="Pallavaram" />
            <option value="Bidar" />
            <option value="Munger" />
            <option value="Panchkula" />
            <option value="Burhanpur" />
            <option value="Raurkela" />
            <option value="Kharagpur" />
            <option value="Dindigul" />
            <option value="Gandhinagar" />
            <option value="Hospet" />
            <option value="Nangloi Jat" />
            <option value="Malda" />
            <option value="Ongole" />
            <option value="Deoghar" />
            <option value="Chapra" />
            <option value="Haldia" />
            <option value="Khandwa" />
            <option value="Nandyal" />
            <option value="Morena" />
            <option value="Amroha" />
            <option value="Anand" />
            <option value="Bhind" />
            <option value="Bhalswa Jahangir Pur" />
            <option value="Madhyamgram" />
            <option value="Bhiwani" />
            <option value="Navi Mumbai" />
            <option value="Baharampur" />
            <option value="Ambala" />
            <option value="Morvi" />
            <option value="Fatehpur" />
            <option value="Rae Bareli" />
            <option value="Khora" />
            <option value="Bhusawal" />
            <option value="Orai" />
            <option value="Bahraich" />
            <option value="Vellore" />
            <option value="Mahesana" />
            <option value="Sambalpur" />
            <option value="Raiganj" />
            <option value="Sirsa" />
            <option value="Danapur" />
            <option value="Serampore" />
            <option value="Sultan Pur Majra" />
            <option value="Guna" />
            <option value="Jaunpur" />
            <option value="Panvel" />
            <option value="Shivpuri" />
            <option value="Surendranagar Dudhrej" />
            <option value="Unnao" />
            <option value="Hugli and Chinsurah" />
            <option value="Alappuzha" />
            <option value="Kottayam" />
            <option value="Machilipatnam" />
            <option value="Shimla" />
            <option value="Adoni" />
            <option value="Udupi" />
            <option value="Katihar" />
            <option value="Proddatur" />
            <option value="Mahbubnagar" />
            <option value="Saharsa" />
            <option value="Dibrugarh" />
            <option value="Jorhat" />
            <option value="Hathras" />
            <option value="Kishanganj" />
            <option value="Karaikudi" />
            <option value="Suryapet" />
          </datalist>
        </div>

        <div className="input-group">
          <Image size={20} className="input-icon" />
          <input
            type="text"
            placeholder="Makeup Studio Name (Optional)"
            value={formData.studioName}
            onChange={(e) => setFormData({...formData, studioName: e.target.value})}
          />
        </div>

        <div className="input-group">
          <Briefcase size={20} className="input-icon" />
          <select
            value={formData.profession}
            onChange={(e) => setFormData({...formData, profession: e.target.value})}
          >
            <option value="">Select Profession</option>
            <option value="makeup-artist">Professional Makeup Artist</option>
            <option value="freelance">Freelance Makeup Artist</option>
            <option value="student">Makeup Student</option>
            <option value="enthusiast">Beauty Enthusiast</option>
            <option value="influencer">Beauty Influencer</option>
            <option value="salon-owner">Salon Owner</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="input-group">
          <Phone size={20} className="input-icon" />
          <input
            type="tel"
            placeholder="Phone Number * (10 digits)"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10)})}
            maxLength={10}
          />
        </div>

        <div className="input-group">
          <Mail size={20} className="input-icon" />
          <input
            type="email"
            placeholder="Email Address *"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>

        <div className="input-group">
          <Sparkles size={20} className="input-icon" />
          <select
            value={formData.skinTone}
            onChange={(e) => setFormData({...formData, skinTone: e.target.value})}
          >
            <option value="">Select Skin Tone</option>
            <option value="very-fair">Very Fair</option>
            <option value="fair">Fair</option>
            <option value="medium">Medium</option>
            <option value="olive">Olive</option>
            <option value="tan">Tan</option>
            <option value="brown">Brown</option>
            <option value="deep-brown">Deep Brown</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div className="input-row">
          <div className="input-group">
            <User size={20} className="input-icon" />
            <select
              value={formData.gender}
              onChange={(e) => setFormData({...formData, gender: e.target.value})}
            >
              <option value="">Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="non-binary">Non-Binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>

          <div className="input-group">
            <input
              type="number"
              placeholder="Age"
              value={formData.age}
              onChange={(e) => setFormData({...formData, age: e.target.value})}
              min="13"
              max="100"
            />
          </div>
        </div>

        <button className="btn-primary" onClick={handleSubmit}>
          Create Account
        </button>

        <p className="link-text" style={{ color: 'white', marginTop: '1rem' }}>
          Already have an account? <span onClick={() => onNavigate('login')}>Login</span>
        </p>
      </div>
    </div>
  );
};

export default SignUpScreen;