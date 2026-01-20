import React from 'react';
import { MapPin, Mail, Phone, Download } from 'lucide-react';

function App() {
  const handleDownload = () => {
    const originalTitle = 'Sofien_Khalifa';
    document.title = 'Sofien_Khalifa';
    
    const printHandler = () => {
      document.title = originalTitle;
      window.removeEventListener('afterprint', printHandler);
    };
    
    window.addEventListener('afterprint', printHandler);
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Fixed Download Button */}
      <button
        onClick={handleDownload}
        className="fixed bottom-8 right-8 bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2 print:hidden"
      >
        <Download className="w-5 h-5" />
        <span>Download CV</span>
      </button>

      {/* Header/Hero Section */}
      <div className="bg-gray-800 text-white print:bg-white print:text-black">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-48 h-48 rounded-full overflow-hidden flex-shrink-0">
              <img 
                src="/imageforcv.jpg" 
                alt="Sofien Khalifa"
                className="w-full h-full object-cover"
                style={{ objectPosition: 'center' }}
              />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">SOFIEN KHALIFA</h1>
              <h2 className="text-2xl text-gray-300 print:text-gray-600 mb-4">Software Engineer</h2>
              <p className="text-gray-400 print:text-gray-700 max-w-2xl">
                Full-stack engineer with 6+ years of experience specializing in React Framework and tests. Strong focus on AI/ML integration and cloud-native development using Azure and AWS. Proven track record of mentoring junior developers and leading technical initiatives in agile environments at Volkswagen AG and other tech companies.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column - Contact & Skills */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow p-6 print:shadow-none">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="text-gray-600" />
                  <span>Braunschweig, Germany 38112</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-gray-600" />
                  <a href="tel:+4917271318761" className="text-blue-600 hover:underline print:text-gray-900 print:no-underline">
                    +491727131876
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-gray-600" />
                  <a href="mailto:sofien.khalifa@outlook.com" className="text-blue-600 hover:underline print:text-gray-900 print:no-underline">
                    sofien.khalifa@outlook.com
                  </a>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-lg shadow p-6 print:shadow-none">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Technical Skills</h3>
              
              {/* Frontend */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-700 mb-2">Frontend</h4>
                <div className="space-y-2">
                  <div className="bg-gray-100 px-3 py-2 rounded">React.js / React Native</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Angular.js / vue.js</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">TypeScript</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Jest / Cypress</div>
                </div>
              </div>

              {/* Backend */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-700 mb-2">Backend</h4>
                <div className="space-y-2">
                  <div className="bg-gray-100 px-3 py-2 rounded">Python / Django</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Java</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Node.js</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">PHP</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">C#</div>

                </div>
              </div>

              {/* Cloud & DevOps */}
              <div className="mb-4">
                <h4 className="font-semibold text-gray-700 mb-2">Cloud & DevOps</h4>
                <div className="space-y-2">
                  <div className="bg-gray-100 px-3 py-2 rounded">Azure Cloud</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">AWS</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">GitHub Actions / CI/CD</div>
                </div>
              </div>

              {/* AI/ML */}
              <div>
                <h4 className="font-semibold text-gray-700 mb-2">AI/ML</h4>
                <div className="space-y-2">
                  <div className="bg-gray-100 px-3 py-2 rounded">Machine Learning Integration</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">AI Model Implementation</div>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="bg-white rounded-lg shadow p-6 print:shadow-none">
              <h3 className="text-xl font-bold mb-4 text-gray-800">Languages</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>English</span>
                  <span>Upper intermediate (B2)</span>
                </div>
                <div className="flex justify-between">
                  <span>French</span>
                  <span>Upper intermediate (B2)</span>
                </div>
                <div className="flex justify-between">
                  <span>German</span>
                  <span>Elementary (A2)</span>
                </div>
                <div className="flex justify-between">
                  <span>Arabic</span>
                  <span>Native </span>
                </div>
              </div>
            </div>

             {/* Hobbies */}
            <div className="bg-white rounded-lg shadow p-6 print:shadow-none">
              <h3  className="text-xl font-bold mb-4 text-gray-800">Hobbies</h3>
              <div className="space-y-2">
                  <div className="bg-gray-100 px-3 py-2 rounded">soccer</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Photography</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Video Games</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Swimming </div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Traveling</div>
                  <div className="bg-gray-100 px-3 py-2 rounded">Reading books</div>
                </div>
            </div>
          </div>

          {/* Right Column - Experience & Education */}
          <div className="md:col-span-2 space-y-8">
            {/* Work Experience */}
            <div className="bg-white rounded-lg shadow p-6 print:shadow-none">
              <h3 className="text-xl font-bold mb-6 text-gray-800">Work Experience</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">Mid Level Software Engineer</h4>
                    <span className="text-gray-600">2024-04 / 2025-11</span>
                  </div>
                  <div className="text-gray-600 mb-2">Novobit Group GMBH, Braunschweig</div>
                  <ul className="list-disc list-inside text-gray-700 space-y-1">
                    <li>Lead the implementation of AI/ML solutions for business process optimization.</li>
                    <li>Mentor junior developers.</li>
                    <li>Translated UI/UX design wireframes from tools like Figma or Adobe XD into high-quality, functional code, ensuring a consistent user experience.</li>
                    <li>Utilized the React DevTools profiler to analyze component rendering and identify performance issues for optimization.</li>
                    <li>Worked within Agile/Scrum development methodologies, participating in sprint planning, daily stand-ups, and retrospectives.</li>
                    <li>Styled applications using modern CSS-in-JS libraries like Styled-Components or Emotion for scoped and modular styling.</li>
                    <li>Integrated RESTful APIs and GraphQL endpoints to fetch, display, and mutate data, enabling dynamic content updates.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">Full-Stack Engineer</h4>
                    <span className="text-gray-600">2022-12 / 2024-06</span>
                  </div>
                  <div className="text-gray-600 mb-2">Volkswagen AG, Wolfsburg</div>
                  <ul className="list-disc list-inside text-gray-700">
                    <li>Developed and maintained System 42 projects using React and Java EE.</li>
                    <li>Implemented CI/CD pipelines using GitHub Actions.</li>
                    <li>Led the migration of monitoring systems to Azure Cloud.</li>
                      <li>Translated UI/UX design wireframes from tools like Figma or Adobe XD into high-quality, functional code, ensuring a consistent user experience.</li>
                    <li>Utilized the React DevTools profiler to analyze component rendering and identify performance issues for optimization.</li>
                    <li>Wrote unit and integration tests for React components using Jest and React Testing Library (RTL) to ensure code reliability, achieving over [95]% test coverage.</li>
                    <li>Worked within Agile/Scrum development methodologies, participating in sprint planning, daily stand-ups, and retrospectives.</li>
                    <li>Styled applications using modern CSS-in-JS libraries like Styled-Components or Emotion for scoped and modular styling.</li>
                    <li>Integrated RESTful APIs and GraphQL endpoints to fetch, display, and mutate data, enabling dynamic content updates.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">Backend Developer</h4>
                    <span className="text-gray-600">2021-01 / 2022-11</span>
                  </div>
                  <div className="text-gray-600 mb-2">Neapolis Development, Nabeul</div>
                  <ul className="list-disc list-inside text-gray-700">
                    <li>Spearheaded the end-to-end development of an insurance platform utilizing the Django framework for a unified full-stack solution. Designed the backend models, business logic, and a dynamic frontend interface using Django Templates, ensuring seamless data flow and user experience.</li>
                    <li>Owned the development, optimization, and testing of the platform's RESTful APIs. Conducted systematic profiling to identify bottlenecks, leading to a 40% performance increase via optimized database indexing, query refinement, and implementing Django caching mechanisms.</li>
                    <li>Championed code quality and reliability by establishing a robust testing strategy using Django's testing framework, covering critical API endpoints and core functionalities to minimize regressions.</li>
                    <li>Coordinated development efforts with a distributed team in France, facilitating clear technical communication, integrating feedback, and ensuring consistent progress toward shared project milestones in an international Agile environment.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">Full-Stack Engineer and Team Leader</h4>
                    <span className="text-gray-600">2021-09 / 2022-01</span>
                  </div>
                  <div className="text-gray-600 mb-2">Fideness Startup, Tunis</div>
                  <ul className="list-disc list-inside text-gray-700">
                    <li>Led the full-stack development and deployment of a React Native application from concept to launch on both the Apple App Store and Google Play Store, managing the entire software lifecycle.</li>
                    <li>Managed AWS infrastructure and deployment pipelines.</li>
                    <li>Directed a cross-functional team of 5 engineers spanning mobile and web platforms, implementing Agile practices, conducting sprint planning, and facilitating code reviews to ensure high-quality deliverables and alignment with product roadmaps.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-lg shadow p-6 print:shadow-none">
              <h3 className="text-xl font-bold mb-6 text-gray-800">Education</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">Master's in Software Engineering</h4>
                    <span className="text-gray-600">2018-09 / 2021-05</span>
                  </div>
                  <div className="text-gray-600">Private Advanced School of Engineering And Technology - Tunisia</div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <h4 className="font-semibold">Bachelor in Electronic Systems</h4>
                    <span className="text-gray-600">2014-09 / 2018-05</span>
                  </div>
                  <div className="text-gray-600">Higher Institute of Applied Sciences and Technology of Sousse</div>
                </div>
              </div>
            </div>

            {/* References */}
            <div className="bg-white rounded-lg shadow p-6 print:shadow-none">
              <h3 className="text-xl font-bold mb-4 text-gray-800">References</h3>
              <div>
                <p className="font-medium">Mr. Frank Ostermann, Volkswagen AG</p>
                <a href="mailto:frank.ostermann@volkswagen.de" className="text-blue-600 hover:underline print:text-gray-900 print:no-underline">
                  frank.ostermann@volkswagen.de</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;