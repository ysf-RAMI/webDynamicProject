import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const InputField = ({ label, id, type, autoComplete }) => (
  <div>
    <label htmlFor={id} className="block text-sm/6 font-medium text-gray-700">
      {label}
    </label>
    <div className="mt-2">
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        className="block w-full rounded-md bg-white px-3 py-1.5 text-gray-900 
                 shadow-sm ring-1 ring-inset ring-gray-300 
                 placeholder:text-gray-400 focus:ring-2 
                 focus:ring-inset focus:ring-indigo-600 
                 sm:text-sm sm:leading-6"
      />
    </div>
  </div>
);

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);

  const handleToggle = () => setIsRegister(!isRegister);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={isRegister ? 'register' : 'login'}
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={fadeIn}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          <div className="bg-white rounded-lg shadow-xl p-8">
            <div className="text-center">
              <motion.img
                whileHover={{ scale: 1.1 }}
                src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                alt="Your Company"
                className="mx-auto h-12 w-auto"
              />
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 text-3xl font-bold tracking-tight text-gray-900"
              >
                {isRegister ? 'Create your account' : 'Sign in to your account'}
              </motion.h2>
            </div>

            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-8 space-y-6"
              action="#"
              method="POST"
            >
              <InputField
                label="Email address"
                id="email"
                type="email"
                autoComplete="email"
              />

              <div>
                <div className="flex items-center justify-between">
                  <InputField
                    label="Password"
                    id="password"
                    type="password"
                    autoComplete="current-password"
                  />
                  {!isRegister && (
                    <div className="text-sm">
                      <a
                        href="#"
                        className="font-medium text-indigo-600 hover:text-indigo-500"
                      >
                        Forgot password?
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent 
                         rounded-md shadow-sm text-sm font-medium text-white 
                         bg-indigo-600 hover:bg-indigo-700 focus:outline-none 
                         focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {isRegister ? 'Create Account' : 'Sign in'}
              </motion.button>
            </motion.form>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-6 text-center text-sm text-gray-600"
            >
              {isRegister ? 'Already have an account?' : 'Not a member?'}{' '}
              <button
                onClick={handleToggle}
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                {isRegister ? 'Sign in' : 'Register now'}
              </button>
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
