import { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

// Componente da Barra de Navegação
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-bold">
          MinhaPágina
        </Link>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
        <ul className="hidden md:flex space-x-6">
          <li><Link to="/" className="text-gray-300 hover:text-white transition duration-300 flex items-center">
            <svg className="h-5 w-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            Pagina Inicial
          </Link></li>
          <li><Link to="/servicos" className="text-gray-300 hover:text-white transition duration-300 flex items-center">
            <svg className="h-5 w-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            Serviços
          </Link></li>
          <li><Link to="/sobre" className="text-gray-300 hover:text-white transition duration-300 flex items-center">
            <svg className="h-5 w-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            Sobre
          </Link></li>
          <li><Link to="/contato" className="text-gray-300 hover:text-white transition duration-300 flex items-center">
            <svg className="h-5 w-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
            Contato
          </Link></li>
        </ul>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-white rounded-lg p-2 shadow-xl">
          <ul className="flex flex-col space-y-1">
            <li><Link to="/" onClick={() => setIsOpen(false)} className="text-gray-700 hover:bg-gray-100 transition duration-300 flex items-center w-full text-left px-3 py-2 rounded-md">
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            Pagina Inicial
            </Link></li>
            <li><Link to="/servicos" onClick={() => setIsOpen(false)} className="text-gray-700 hover:bg-gray-100 transition duration-300 flex items-center w-full text-left px-3 py-2 rounded-md">
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              Serviços
            </Link></li>
            <li><Link to="/sobre" onClick={() => setIsOpen(false)} className="text-gray-700 hover:bg-gray-100 transition duration-300 flex items-center w-full text-left px-3 py-2 rounded-md">
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Sobre
            </Link></li>
            <li><Link to="/contato" onClick={() => setIsOpen(false)} className="text-gray-700 hover:bg-gray-100 transition duration-300 flex items-center w-full text-left px-3 py-2 rounded-md">
              <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
              Contato
            </Link></li>
          </ul>
        </div>
      )}
    </nav>
  );
}

// Componentes de Página (Placeholder)
function Home() {
  return (
    // O background foi movido para o elemento <main> no componente App para que ocupe todo o espaço até o rodapé.
    <div
      className="h-full flex flex-col justify-center items-center text-center"
    >
      {/* A sobreposição escura e o desfoque agora cobrem toda a área para garantir a legibilidade */}
      <div className="bg-gray-900 bg-opacity-60 backdrop-blur-md p-6 md:p-10 w-full h-full flex flex-col justify-center items-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-white">Bem-vindo à Minha Página!</h1>
        <p className="text-lg md:text-xl text-gray-200">Trabalho de React</p>
      </div>
    </div>
  );
}

function Servicos() {
  return (
    <div className="p-6 md:p-10 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Nossos Serviços</h1>
      <ul className="list-disc list-inside text-base md:text-lg text-gray-600 space-y-2">
        <li>Desenvolvimento Web Moderno e Responsivo</li>
        <li>Consultoria Estratégica de TI</li>
        <li>Design de UI/UX Centrado no Usuário</li>
        <li>Soluções de E-commerce</li>
      </ul>
    </div>
  );
}

function Sobre() {
  return (
    <div className="p-6 md:p-10 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Sobre Nós</h1>
      <p className="text-base md:text-lg text-gray-600 leading-relaxed">Somos uma equipe apaixonada por tecnologia e inovação, dedicada a criar soluções digitais que transformam negócios e melhoram a vida das pessoas.</p>
    </div>
  );
}

function Contato() {
  return (
    <div className="p-6 md:p-10 bg-white rounded-lg shadow-md">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Contato</h1>
      <p className="text-base md:text-lg text-gray-600">Entre em contato conosco pelo e-mail: <a href="sancaelton1@gmail.com" className="text-blue-500 hover:underline">sancaelton1@gmail.com</a></p>
    </div>
  );
}

// Componente Principal da Aplicação
export default function App() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Estilos e classes condicionais para o background da página inicial
  const mainBgStyle = isHomePage
    ? { backgroundImage: "url('https://images.unsplash.com/photo-1624996752380-8ec242e0f85d?auto=format&fit=crop')" }
    : {};
  const mainBgClasses = isHomePage ? 'bg-cover bg-center' : '';

  return (
    <div className="font-sans bg-gray-50 min-h-screen flex flex-col">
      <Navbar />
      {/* O layout do container principal é ajustado para a página inicial não ter padding */}
      <main
        className={`flex-grow ${isHomePage ? '' : 'container mx-auto p-4'} ${mainBgClasses}`}
        style={mainBgStyle}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servicos" element={<Servicos />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/contato" element={<Contato />} />
        </Routes>
      </main>
      {/* O rodapé agora é exibido em todas as páginas, com margem ajustada. */}
      <footer className={`bg-gray-800 text-white text-center p-4 ${isHomePage ? '' : 'mt-8'}`}>
        <p>&copy; 2025 MinhaPágina</p>
      </footer>
    </div>
  );
}
