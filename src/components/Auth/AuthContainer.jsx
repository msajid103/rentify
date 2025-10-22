
import { Home} from 'lucide-react';

const AuthContainer = ({ title, content, children }) => {
   
  return (
    <div className="min-h-screen w-full relative flex items-center justify-center p-6">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.1.0&auto=format&fit=crop&w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      <div className="relative w-full max-w-[647px] bg-white rounded-[20px] shadow-2xl p-12">
        <div className="flex flex-col items-center mb-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-2 rounded-lg">
                <Home className="w-8 h-8 text-white" />
              </div>
              <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
                Rentify
              </span>
            </div>
          </div>
          <h1 className="text-3xl font-semibold mb-2 text-gray-900">{title || ""}</h1>
          <h2 className="text-base text-gray-600">{content || ""}</h2>
        </div>
        {children}

        <p className="p-7 text-center text-gray-600">
          Need Help?{' '}
          <a href="#" className="text-blue-600 hover:underline">
            Contact Support
          </a>
        </p>
      </div>
    </div>
  );
};

export default AuthContainer;