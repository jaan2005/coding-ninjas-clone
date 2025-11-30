import React from 'react';

// --- Mock Data for Courses ---
const coursesData = [
  {
    id: 1,
    title: 'Full Stack Web Development Job Bootcamp with GenAI',
    description: 'Job ready AI-infused curriculum with 15+ industry ready projects.',
    category: 'Job bootcamp',
    duration: '9 months',
    imageUrl: 'https://placehold.co/600x400/FFF0E6/F76B1A?text=Course'
  },
  {
    id: 2,
    title: 'Professional Certification in Data Analytics with GenAI',
    description: 'In collaboration with Vishlesan i-hub, IIT Patna. Build a strong foundation.',
    category: 'Certification',
    duration: '6 months',
    imageUrl: 'https://placehold.co/600x400/E6F2FF/1E3A8A?text=Course'
  },
  {
    id: 3,
    title: 'Advanced Certification in GenAI & Multi Agent Systems',
    description: 'Master advanced AI topics including LLMs and multi-agent systems.',
    category: 'Certification',
    duration: '6 months',
    imageUrl: 'https://placehold.co/600x400/F0F0F0/313131?text=Course'
  },
];

// --- Mock Data for Testimonials ---
const testimonials = [
  {
    id: 1,
    name: 'Twisam',
    role: 'Full Stack Developer',
    company: 'Cogent e Private ltd',
    quote: 'From optometrist to IT pro, thanks to Coding Ninjas. Their lessons help me excel in projects. CN transformed my journey, giving me clarity and optimization skills!',
    imageUrl: 'https://placehold.co/100x100/E6F2FF/1E3A8A?text=Twisam'
  },
  {
    id: 2,
    name: 'Onkar Lapate',
    role: 'SDE-1',
    company: 'Bombay Softwares',
    quote: 'Chose Coding Ninjas for structured, high-quality learning due to lack of support & structure. Top-notch mentors, quick TAs, and a supportive community. Best decision ever.',
    imageUrl: 'https://placehold.co/100x100/FFF0E6/F76B1A?text=Onkar'
  },
  {
    id: 3,
    name: 'Durgesh Chaubey',
    role: 'SDE - 1',
    company: 'Master Card',
    quote: 'Coding Ninjas exceeded my college experience. After the course, I transitioned from a consultant to an SDE-1. Exceptional faculty, including alumni from top institutions.',
    imageUrl: 'https://placehold.co/100x100/F0F0F0/313131?text=Durgesh'
  },
];

// --- Mock Data for Stats ---
const statsData = [
  { id: 1, value: '1.5 Lac+', label: 'learners cracked dream roles' },
  { id: 2, value: '1,400', label: 'Alumni in MAANG & Unicorns' },
  { id: 3, value: '1 Cr+', label: 'highest CTC after course' },
  { id: 4, value: '128%', label: 'average hike via placement cell' },
];

// --- Mock Data for Faculty ---
const facultyData = [
  {
    id: 1,
    name: 'Ankush Singla',
    title: 'Co-Founder & Instructor',
    companies: 'Stanford, Amazon',
    teaches: 'Data Structures, Competitive Programming',
    imageUrl: 'https://placehold.co/400x300/F76B1A/white?text=Faculty'
  },
  {
    id: 2,
    name: 'Parikh Jain',
    title: 'Instructor & Founding Member',
    companies: 'IIT Bombay, Amazon',
    teaches: 'Python, DSA, Web Dev',
    imageUrl: 'https://placehold.co/400x300/1E3A8A/white?text=Faculty'
  },
  {
    id: 3,
    name: 'Manisha Khattar',
    title: 'Instructor & Founding Member',
    companies: 'IIT Delhi, Morgan Stanley',
    teaches: 'Java, DSA, Interview Prep',
    imageUrl: 'https://placehold.co/400x300/313131/white?text=Faculty'
  },
];

// --- Mock Data for Media Logos ---
const mediaLogos = [
  { id: 1, name: 'TedX', imageUrl: 'https://placehold.co/150x60/FAFAFA/B0B0B0?text=TEDx' },
  { id: 2, name: 'India Today', imageUrl: 'https://placehold.co/150x60/FAFAFA/B0B0B0?text=India+Today' },
  { id: 3, name: 'Business Standard', imageUrl: 'https://placehold.co/150x60/FAFAFA/B0B0B0?text=Business+Standard' },
  { id: 4, name: 'YourStory', imageUrl: 'https://placehold.co/150x60/FAFAFA/B0B0B0?text=YourStory' },
  { id: 5, name: 'Economic Times', imageUrl: 'https://placehold.co/150x60/FAFAFA/B0B0B0?text=Economic+Times' },
  { id: 6, name: 'Forbes', imageUrl: 'https://placehold.co/150x60/FAFAFA/B0B0B0?text=Forbes' },
];


// --- 1. Navbar Component ---
const Navbar = () => {
  return (
    <nav className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Side: Logo and Main Nav */}
          <div className="flex items-center space-x-8">
            {/* Logo */}
            <div className="flex-shrink-0">
              <img
                className="h-8 w-auto"
                src="https://asset.brandfetch.io/idq-b9-S-S/idj-33-p9j.png" // Using a known good placeholder
                alt="Coding Ninjas"
              />
            </div>
            
            {/* Main Navigation */}
            <div className="hidden md:flex space-x-6">
              <a href="#" className="text-gray-700 hover:text-cn-orange font-medium text-sm">
                Courses
              </a>
              <a href="#" className="text-gray-700 hover:text-cn-orange font-medium text-sm">
                Bootcamps
              </a>
              <a href="#" className="text-gray-700 hover:text-cn-orange font-medium text-sm">
                Resources
              </a>
              <a href="#" className="text-gray-700 hover:text-cn-orange font-medium text-sm">
                Community
              </a>
            </div>
          </div>

          {/* Right Side: Auth buttons */}
          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="hidden sm:inline-block bg-cn-orange/10 text-cn-orange font-medium px-4 py-2 rounded-lg text-sm hover:bg-cn-orange/20"
            >
              Become AI ready
            </a>
            <button
              className="bg-cn-orange text-white font-medium px-4 py-2 rounded-lg text-sm hover:bg-opacity-90"
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// --- 2. Hero Component ---
const Hero = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Get the tech career you deserve.{' '}
            <span className="text-cn-orange">Faster.</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-600">
            Structured coding courses that get you there faster with confidence.
          </p>

          <div className="mt-10">
            <a
              href="#"
              className="inline-block bg-cn-orange text-white font-bold text-lg px-8 py-4 rounded-lg shadow-lg hover:bg-opacity-90 transition-colors duration-200"
            >
              Find Your Course
            </a>
          </div>

          <div className="mt-12">
            <p className="text-sm font-medium text-gray-500">
              Trusted by 1.5 Lac+ learners from 4,400+ colleges
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

// --- 3. Course Card (Child Component) ---
const CourseCard = ({ title, description, category, duration, imageUrl }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform hover:scale-105 duration-300">
      <img className="h-48 w-full object-cover" src={imageUrl} alt={title} />
      
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-3">
          <span className="inline-block bg-orange-100 text-cn-orange text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {category}
          </span>
          <span className="inline-block bg-gray-100 text-gray-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {duration}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-2 h-14 overflow-hidden">
          {title}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 h-16 overflow-hidden">
          {description}
        </p>
        
        <a
          href="#"
          className="font-medium text-cn-orange hover:text-orange-700"
        >
          Visit course page &rarr;
        </a>
      </div>
    </div>
  );
};

// --- 4. Courses Section Component ---
const Courses = () => {
  return (
    <div className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
          Our Courses
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              description={course.description}
              category={course.category}
              duration={course.duration}
              imageUrl={course.imageUrl}
            />
          ))}
        </div>

      </div>
    </div>
  );
};

// --- 5. Testimonial Card (Child Component) ---
const TestimonialCard = ({ story }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col h-full">
      <p className="text-gray-600 italic mb-4 flex-grow">
        "{story.quote}"
      </p>
      
      <div className="flex items-center">
        <img 
          className="w-12 h-12 rounded-full mr-4 object-cover" 
          src={story.imageUrl} 
          alt={story.name} 
        />
        <div>
          <p className="font-bold text-gray-900">{story.name}</p>
          <p className="text-sm text-gray-500">{story.role} @ {story.company}</p>
        </div>
      </div>
    </div>
  );
};

// --- 6. Success Stories Section Component ---
const SuccessStories = () => {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
          Stories from people like you
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((story) => (
            <TestimonialCard key={story.id} story={story} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a
            href="#"
            className="text-cn-orange font-medium border border-cn-orange rounded-lg px-6 py-3 hover:bg-cn-orange/10 transition-colors duration-200"
          >
            Read all success stories
          </a>
        </div>
        
      </div>
    </div>
  );
};

// --- 7. Stats Section Component ---
const StatsSection = () => {
  return (
    <div className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12 max-w-2xl mx-auto">
          9 years of transforming tech careers
        </h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          
          {statsData.map((stat) => (
            <div key={stat.id} className="p-4">
              <p className="text-4xl lg:text-5xl font-extrabold text-cn-orange mb-2">
                {stat.value}
              </p>
              <p className="text-base text-gray-600 max-w-xs mx-auto">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
        
      </div>
    </div>
  );
};

// --- 8. Faculty Card (Child Component) ---
const FacultyCard = ({ person }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg text-center overflow-hidden">
      <img 
        className="w-full h-56 object-cover object-center" 
        src={person.imageUrl} 
        alt={person.name} 
      />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
        <p className="text-sm text-cn-orange font-medium">{person.title}</p>
        <p className="text-sm text-gray-500 mt-1">{person.companies}</p>
        
        <div className="border-t border-gray-100 my-4"></div>
        
        <p className="text-xs text-gray-500 mb-1">TEACHES:</p>
        <p className="text-sm text-gray-700 font-medium">{person.teaches}</p>
      </div>
    </div>
  );
};

// --- 9. Faculty Section Component ---
const FacultySection = () => {
  return (
    <div className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
          Faculty that brings out the best in you
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {facultyData.map((person) => (
            <FacultyCard key={person.id} person={person} />
          ))}
        </div>
        
      </div>
    </div>
  );
};

// --- 10. Spotlight Section Component ---
const SpotlightSection = () => {
  return (
    <div className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
          Coding Ninjas in spotlight
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-12 items-center">
          
          {mediaLogos.map((logo) => (
            <div key={logo.id} className="flex justify-center grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all">
              <img 
                className="h-8 w-auto" 
                src={logo.imageUrl} 
                alt={logo.name} 
              />
            </div>
          ))}

        </div>
        
      </div>
    </div>
  );
};

// --- 11. Footer Component ---
const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          
          {/* Column 1: Logo & Contact */}
          <div className="col-span-2 lg:col-span-1">
            <img
              className="h-8 w-auto mb-4"
              src="https://asset.brandfetch.io/idq-b9-S-S/idj-33-p9j.png" // Placeholder logo
              alt="Coding Ninjas"
              style={{ filter: 'brightness(0) invert(1)' }} // Invert colors to make it white
            />
            <p className="text-sm mb-2">Toll Free: 1800-123-3598</p>
            <p className="text-sm">Email: contact@codingninjas.com</p>
          </div>

          {/* Column 2: Products */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">PRODUCTS</h4>
            <a href="#" className="block mb-2 text-sm hover:text-white">Job Bootcamp</a>
            <a href="#" className="block mb-2 text-sm hover:text-white">Professional Certifications</a>
            <a href="#" className="block mb-2 text-sm hover:text-white">Student Certifications</a>
          </div>

          {/* Column 3: Community */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">COMMUNITY</h4>
            <a href="#" className="block mb-2 text-sm hover:text-white">10X Club</a>
            <a href="#" className="block mb-2 text-sm hover:text-white">Student Chapters</a>
            <a href="#" className="block mb-2 text-sm hover:text-white">Hire from us</a>
          </div>

          {/* Column 4: Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">LINKS</h4>
            <a href="#" className="block mb-2 text-sm hover:text-white">Careers</a>
            <a href="#" className="block mb-2 text-sm hover:text-white">Privacy Policy</a>
            <a href="#" className="block mb-2 text-sm hover:text-white">Terms & Conditions</a>
            <a href="#" className="block mb-2 text-sm hover:text-white">Press Release</a>
          </div>

          {/* Column 5: Social */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">FOLLOW US</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white">FB</a>
              <a href="#" className="hover:text-white">IG</a>
              <a href="#" className="hover:text-white">LI</a>
              <a href="#" className="hover:text-white">TW</a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-sm text-center">
          <p>Copyright © Sunrise Mentors Pvt. Ltd.</p>
        </div>
      </div>
    </footer>
  );
};


// --- Main App Component ---
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <main>
        <Hero />
        <Courses />
        <SuccessStories />
        <StatsSection />
        <FacultySection />
        <SpotlightSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;