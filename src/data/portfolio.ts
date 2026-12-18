export const name = 'Sayan Bhuiya'
export const intro = 'I study Biochemical Engineering at Jadavpur University and build full-stack apps, networking tools and AI chatbots.'
export const email = 'sayanbhuiya555@gmail.com'
export const github = 'https://github.com/xarlos12'
export const linkedin = 'https://www.linkedin.com/in/sayan-bhuiya-0a4353215/'
export const resume = '/resume.pdf'
export const projects = [
  {
    title: 'Destiny', date: 'December 2025',
    problem: 'Travelers need to find homestays by location and book dates without overlapping another reservation.',
    work: 'I built a booking platform with location search, property listings and image uploads. I added authentication and date checks to the booking API, optimized database queries and deployed the app to the cloud.',
    stack: 'Node.js · Express.js · MongoDB · REST APIs · JWT · MVC',
    links: { 'Live demo': 'https://destiny-6jyi.onrender.com/' }
  },
  {
    title: 'DPI Engine', date: '2025',
    problem: 'Classifying live network traffic requires inspecting packets as they arrive.',
    work: 'I built a Java engine that identifies 22 application types. It processes packets in parallel to keep latency low while analyzing TLS SNI, DNS, HTTP headers and QUIC.',
    stack: 'Java · Multithreading · TLS SNI · DNS · HTTP · QUIC',
    links: { 'Live demo': 'https://dpi-engine-ctds.onrender.com/' }
  },
  {
    title: 'Chatbot for Destiny', date: 'August 2026',
    problem: 'Travelers want homestay suggestions that match their individual preferences.',
    work: 'I built a chatbot that retrieves relevant listings from Destiny’s property data using Pinecone. It uses an LLM to recommend stays based on what the traveler asks for.',
    stack: 'RAG · Pinecone · Vector databases · LLM APIs',
    links: { GitHub: 'https://github.com/xarlos12/Chatbot-for-Destiny' }
  }
]
export const experience = [{
  company: 'Allied Blenders & Distillers', date: 'Jan – Feb 2026',
  role: 'Production Analyst', location: 'Kalyani, India',
  summary: 'I streamlined production workflows and worked across teams to improve manufacturing efficiency. I reduced equipment downtime by tracing failures to their causes and fixing them. I also evaluated and introduced new technologies into plant operations.'
}]
export const skills = {
  Languages: 'Java, C/C++, Python, JavaScript, HTML, CSS',
  'Web & backend': 'Node.js, Express.js, React, REST APIs, MVC, MongoDB, JWT authentication',
  'AI & ML': 'Retrieval-augmented generation (RAG), LLM APIs, prompt engineering, vector databases (Pinecone)',
  'Core CS': 'Object-oriented programming, database management systems, computer networks, operating systems, multithreading',
  'Data structures & algorithms': 'Arrays, linked lists, recursion, stacks, trees, binary search, graphs, dynamic programming',
  Tools: 'Git, GitHub, Streamlit'
}
export const education = [
  { school: 'Jadavpur University', date: 'Expected May 2027', degree: 'B.E. in Biochemical Engineering', location: 'Kolkata, India', gpa: '7.62' },
  { school: 'K.U.E.H.S', date: '2022', degree: 'Higher Secondary (Class XII), Science (PCMB)', location: 'Kalyani, India', gpa: '9.16' }
]
