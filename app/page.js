const programs = [
  ['Clean Water', 'Expanding access to safe, reliable water in underserved communities.'],
  ['Disability Support', 'Promoting dignity, inclusion and practical assistance for people with disabilities.'],
  ['Food Support', 'Providing essential food packages to vulnerable children and low-income households.'],
  ['Environmental Care', 'Supporting cleaner, healthier and more resilient communities.'],
  ['Education', 'Helping children access learning materials, opportunities and encouragement.'],
];

const team = [
  ['Mohamed Saidi', 'Chief Executive Officer', '/images/team/mohamed.jpg'],
  ['Johari Salum', 'Secretary', '/images/team/johari.jpg'],
  ['Rukia Daud', 'Treasurer', '/images/team/rukia.jpg'],
  ['Adam Saidi', 'Media Manager', '/images/team/adam.jpg'],
  ['Johnson Edwin', 'Programs Officer', '/images/team/johnson.jpg'],
];

const campaigns = [
  ['Gusa Maisha Season II', 'Mwangesanya, Bagamoyo', 'Upcoming', 'A clean-water and household-support campaign for remote families.', 18],
  ['Future Yao Inaanzia Kwetu', 'Tanzania', 'Completed', 'Helping vulnerable children begin a brighter future through practical support.', 100],
  ['Hedhi Salama', 'Tanzania', 'Completed', 'Promoting menstrual dignity, health education and access to essential supplies.', 100],
  ['Gusa Maisha Season I', 'Tanzania', 'Completed', 'Community outreach focused on vulnerable households and children.', 100],
];

const gallery = [
  '/images/gallery/wheelchair.jpg', '/images/gallery/child.jpg', '/images/gallery/woman-books.jpg',
  '/images/gallery/community.jpg', '/images/gallery/support.jpg', '/images/gallery/distribution.jpg',
  '/images/gallery/children.jpg', '/images/gallery/girl.jpg'
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home"><img src="/logo.png" alt="Friends Forever Foundation logo"/><span>Friends Forever Foundation</span></a>
          <div className="links">
            <a href="#about">About</a><a href="#programs">Programs</a><a href="#campaigns">Campaigns</a><a href="#gallery">Gallery</a><a href="#team">Team</a><a href="#contact">Contact</a>
          </div>
          <a className="btn small" href="#donate">Donate Now</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <video autoPlay muted loop playsInline poster="/images/gallery/wheelchair.jpg"><source src="/hero.mp4" type="video/mp4"/></video>
        <div className="hero-overlay" />
        <div className="hero-content container">
          <p className="eyebrow">Friends Forever Foundation · Tanzania</p>
          <h1>Prosperity Is What We Seek</h1>
          <p className="lead">Supporting vulnerable children, low-income households and remote communities through compassion, dignity and sustainable action.</p>
          <div className="hero-actions"><a className="btn" href="#donate">Donate Now</a><a className="btn ghost" href="#campaigns">Explore Campaigns</a></div>
        </div>
      </section>

      <section className="stats container" aria-label="Foundation highlights">
        <div><strong>2022</strong><span>Established</span></div><div><strong>4</strong><span>Major Campaigns</span></div><div><strong>5</strong><span>Core Program Areas</span></div><div><strong>All Tanzania</strong><span>Our Reach</span></div>
      </section>

      <section id="about" className="section container split">
        <div className="image-card"><img src="/images/gallery/wheelchair.jpg" alt="Foundation volunteer supporting a child using a wheelchair"/></div>
        <div><p className="eyebrow green">Who we are</p><h2>Compassion that reaches beyond the easy places.</h2><p>Friends Forever Foundation was established in 2022 to give back to society through charitable action. We mainly support orphans, vulnerable children and low-income households across Tanzania, especially in remote communities that are often overlooked.</p><p>Our mission is to transform lives, restore hope and bring smiles through practical, transparent and sustainable initiatives.</p><div className="vision"><b>Our Vision</b><span>A society where everyone can access basic needs without unnecessary barriers.</span></div></div>
      </section>

      <section id="programs" className="section soft"><div className="container"><p className="eyebrow green">What we do</p><h2>Programs designed around real community needs.</h2><div className="cards programs">{programs.map(([title,text],i)=><article className="card" key={title}><span className="number">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>

      <section id="campaigns" className="section container"><p className="eyebrow green">Featured campaigns</p><h2>Our work, documented with purpose.</h2><div className="cards campaigns">{campaigns.map(([title,place,status,text,progress])=><article className="campaign" key={title}><div className="campaign-top"><span className={`status ${status==='Completed'?'done':''}`}>{status}</span><span>{place}</span></div><h3>{title}</h3><p>{text}</p><div className="progress"><i style={{width:`${progress}%`}}/></div><small>{progress}% progress</small></article>)}</div></section>

      <section id="gallery" className="section soft"><div className="container"><p className="eyebrow green">From the field</p><h2>Real people. Real moments. Real impact.</h2><div className="gallery">{gallery.map((src,i)=><img key={src} src={src} alt={`Friends Forever Foundation outreach activity ${i+1}`}/>)}</div></div></section>

      <section id="team" className="section container"><p className="eyebrow green">Meet our leadership</p><h2>The people behind the mission.</h2><div className="team-grid">{team.map(([name,role,photo])=><article className="person" key={name}><img src={photo} alt={`${name}, ${role}`}/><div><h3>{name}</h3><p>{role}</p></div></article>)}</div></section>

      <section id="donate" className="donate"><div className="container donate-inner"><div><p className="eyebrow">Support the mission</p><h2>Every contribution can create hope.</h2><p>Your support helps us reach vulnerable children and households in communities where assistance is often limited.</p></div><div className="donation-box"><span>Mix by Yas</span><strong>0653508986</strong><small>Mohamed Saidi</small><hr/><span>Lipa Namba Mix by Yas</span><strong>45298173</strong><small>Friends Forever</small></div></div></section>

      <footer id="contact"><div className="container footer-grid"><div><img className="footer-logo" src="/logo.png" alt="FFF logo"/><h3>Friends Forever Foundation</h3><p>Prosperity Is What We Seek.</p></div><div><h4>Contact</h4><a href="tel:+255792951845">+255 792 951 845</a><a href="mailto:friendforeverfoundation@gmail.com">friendforeverfoundation@gmail.com</a><span>Dar es Salaam, Tanzania</span></div><div><h4>Connect</h4><a href="https://www.facebook.com/profile.php?id=61592144559326">Facebook</a><a href="https://www.instagram.com/friend_forever_foundation">Instagram</a><a href="https://whatsapp.com/channel/0029VbCUuyc9Bb5sKzmR1q47">WhatsApp Channel</a></div></div><div className="copyright">© 2026 Friends Forever Foundation. All rights reserved.</div></footer>
    </main>
  );
}
