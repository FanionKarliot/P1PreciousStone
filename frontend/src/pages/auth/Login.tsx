import { useState } from "react";
import { FloatingInput } from "../../components/form/FloatingInput";
import AuthLayout from "../../components/layout/auth/AuthLayout";
import { HiOutlineRefresh, HiUserAdd } from "react-icons/hi";
import { useAuth } from "../../contexts/auth/AuthContext";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../utils/constants/routes/route.config";

function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { loginUser, error, isLoading, clearError } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    clearError(); // réinitialiser les erreurs avant de soumettre

    const userData = {
      email,
      password,
    };

    const result = await loginUser(userData);

    if (result.success) {
      setEmail('');
      setPassword('');
      navigate(ROUTES.DASHBORD.DASHBOARD.path);
    }else {
      console.log(error);
    }
  };

  return (
    <>
      <div>
        <AuthLayout icon={HiUserAdd} title="Inscription" text="vous">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-6">
              <div>
                <FloatingInput
                  id="email"
                  label="Email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={error}
                  required
                  //   fontVariant="fashion"
                  colorVariant="primary"
                  icon={
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  }
                />
              </div>
              <div>
                <FloatingInput
                  id="password"
                  label="Mot de passe"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={error}
                  required
                  //   fontVariant="fashion"
                  colorVariant="primary"
                  icon={
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  }
                />
              </div>
              <div className="">
                <button
                  type="submit"
                  className="md:flex items-center justify-center space-x-2 px-5 py-2 bg-(--color-primary) hover:bg-(--color-primary-light) text-white rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer w-full"
                  disabled={isLoading} // désactive le bouton pendant le chargement
                >
                  {isLoading ? (
                    <HiOutlineRefresh className="animate-spin h-5 w-5" />
                  ) : (
                      <span className="font-semibold">S'inscrire</span>
                  )}
                </button>
              </div>
            </div>
          </form>
        </AuthLayout>
      </div>
    </>
  );
}

export default Login;
