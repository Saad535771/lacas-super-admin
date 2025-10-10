import React from 'react';
import { NavLink } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Ensure this is imported

function MarketingUpdates() {
  const platforms = [
    {
      name: 'Facebook',
      description:'Struggling to find the right tutor for your child? Lacas Home Tutors connects you with trusted, experienced educators — right at your doorstep.From KG to university level, we offer subject experts for all needs Quality learning starts at home. Book your first session today!',
      icon: 'bi-facebook',
      link: 'https://www.facebook.com/lacashometutors',
    },
    {
      name: 'LinkedIn',
      description:'At Lacas Home Tutors, we believe every student deserves personalized attention.Our one-on-one tutoring helps boost confidence, grades, and understanding.Flexible schedules, expert tutors, and learning that fits your pace.📞 Contact us now and give your child the academic edge they deserve!',
      icon: 'bi-linkedin',
      link: 'https://www.linkedin.com/company/lacas-home-tutors/posts/?feedView=all',
    },
    {
      name: 'Instagram',
      description:'With 1000+ satisfied families, Lacas Home Tutors is Pakistan’s trusted name in education.We provide handpicked tutors for all boards and levels — right in your home.Affordable, reliable, and result-driven tutoring at your convenience. Available in major cities. DM us to learn more!',
      icon: 'bi-instagram',
      link: 'https://www.instagram.com/lacas_home_tutors/',
    },
    {
      name: 'YouTube',
      description:'No more long commutes or crowded academies.Lacas Home Tutors brings expert tutoring to your home — safely and effectively.Every session is tailored to your child’s needs and learning style. Start your journey to better results. Book a trial class today!',
      icon: 'bi-youtube',
      link: 'https://www.youtube.com/@Lacashometutor',
    },
    {
      name: 'TikTok',
      description:'Looking for real stories of student success?🎓 Follow @lacashometutors on TikTok for behind-the-scenes learning, tutor highlights, and academic tips.Our progress, your future — one student at a time. Join the movement. Learn smarter, not harder!',
      icon: 'bi-tiktok',
      link: 'https://www.tiktok.com/@lacashometutors',
    },
    {
      name: 'Snapchat',
      description:'👀 Peek into how Lacas Home Tutors changes lives every day!From tutor visits to student moments — it’s all on Snapchat. Real learning. Real results. Real quick snaps.Add us 👉 lacashometutors for exclusive content!',
      icon: 'bi-snapchat',
      link: 'https://www.snapchat.com/add/lacashometutors',
    },
    {
      name: 'Pinterest',
      description:'Transform your study space, routine, and habits with Lacas Home Tutors.Follow us on Pinterest for ideas, motivation, and academic growth hacks.📖 Boards made for students, parents, and tutors alike. Pin your way to progress with @lacashometutors!',
      icon: 'bi-pinterest',
      link: 'https://www.pinterest.com/lacashometutors',
    },
  ];

  return (
    <section className="container my-5 py-4 px-3 rounded shadow bg-white">
      <div className="text-center mb-4">
        <i className="bi-bullhorn display-4 text-primary mb-2" />
        <h1 className="fw-bold text-dark">Marketing Updates</h1>
        <p className="text-muted lead">
          Stay connected with <strong>Lacas Home Tutors</strong> on all platforms!
        </p>
      </div>

      <div className="row d-flex flex-wrap justify-content-center g-3">
        {platforms.map(({ name, icon, link,description }) => (
          <div className="col-md-4 col-sm-6" key={name}>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-theme d-flex flex-column w-100 h-100 d-flex align-items-center justify-content-center gap-2 py-3 shadow rounded fs-5"
            >
              <i className={`bi ${icon} fs-4`}></i>
              {name}
              <p className='text-light px-4'>
                {description}
              </p>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MarketingUpdates;
