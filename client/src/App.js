
import { Routes, Route, Link } from 'react-router-dom';
import CreateUser from './components/CreateUser';
import CreatePost from './components/CreatePost';
import CreateIssue from './components/CreateIssue';
import CreateFundraiser from './components/CreateFundraiser';
import Login from './components/Login';


import React, { useState, useEffect } from 'react';
function Home() {
  const [illustrationUrl, setIllustrationUrl] = useState('');

  useEffect(() => {
    const illustrationUrls = {
      team: 'https://clipart-library.com/images/zTX4okGTB.jpg',
      collaboration: 'https://st2.depositphotos.com/3591429/7167/i/950/depositphotos_71677683-stock-photo-teamwork-team-together-collaboration-in.jpg',
      growth: 'https://t3.ftcdn.net/jpg/04/33/21/32/360_F_433213276_RDKMinxUmRa5SmxT0vxMin0LVdF05PlN.jpg',
      startup: 'https://media.istockphoto.com/photos/startup-business-picture-id614868018?k=6&m=614868018&s=170667a&w=0&h=I42893Z02_f2zcEvkfdaG9SQjXnCw1YA7ipIezEIpg4=',
      community: 'https://clipartix.com/wp-content/uploads/2016/09/Volunteers-clip-art-black-and-white-free-clipart.jpg',
      creative: 'https://bernardmarr.com/wp-content/uploads/2023/04/The-Intersection-Of-AI-And-Human-Creativity_-Can-Machines-Really-Be-Creative_-1.jpg',
    };

    const topics = Object.keys(illustrationUrls);
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    setIllustrationUrl(illustrationUrls[randomTopic]);
  }, []);

  return (
    <div className="hero">
      <div className="hero-content animate-fadeInUp">
        <h1 className="animate-slideInLeft">Welcome to Our Community</h1>
        <p className="animate-slideInLeft delay-1">
          Connect, share ideas, raise issues, and start fundraisers — all in one place.
        </p>
        <a href="/createuser" className="cta-button animate-fadeInUp delay-2">
          Get Started
        </a>
      </div>
      <div
        className="hero-illustration animate-fadeInUp delay-3"
        style={{ backgroundImage: `url('${illustrationUrl}')` }}
      ></div>
    </div>
  );
}


function App() {
  return (
    <div>
      <nav>
        <ul>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/createuser">Create User</Link></li>
           <li><Link to="/createpost/SRIVARDHAN_1323">Create Post</Link></li>
          <li><Link to="/createissue">Create Issue</Link></li>
          <li><Link to="/createfundraiser">Create Fundraiser</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/createuser" element={<CreateUser />} />
        <Route path="/createpost/:username" element={<CreatePost />} />
        <Route path="/createissue" element={<CreateIssue />} />
        <Route path="/createfundraiser" element={<CreateFundraiser />} />
      </Routes>
    </div>
  );
}




export default App;

