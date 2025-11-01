import { NavLink } from "react-router-dom";
import { ROUTES } from "../../../utils/constants/routes/route.config";
import { HiArrowLeft } from "react-icons/hi";

type AuthLayoutProps = {
  children?: React.ReactNode;
  icon?: React.ElementType;
  title?: string;
  text?: string;
};

function AuthLayout({ children, icon, title, text }: AuthLayoutProps) {
    const Icon = icon;

  return (
    <>
      <div className="text-default min-h-screen p-2">
  <NavLink
    className="fixed top-4 left-4 z-30 hidden md:flex items-center space-x-2 px-5 py-2 bg-(--color-primary) hover:bg-(--color-primary-light) text-white rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer"
    to={ROUTES.PUBLIC.HOME.path}
  >
    <HiArrowLeft className="" /> Retour
  </NavLink>

  <div className="min-h-screen bg-bg flex items-center justify-center p-3">
    <div className="w-full max-w-6xl flex rounded-2xl overflow-hidden shadow-2xl border border-secondary/20">
      {/* Section Image - Gauche */}
      <div className="hidden lg:block w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-primary/90 via-primary-light/80 to-accent/70 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=800&q=80"
          alt="Register"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white p-12">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-6 animate-pulse">
            <span className="text-4xl font-bold">PS</span>
          </div>
          <h2 className="text-4xl font-bold mb-4 text-center text-fashion">
            Bienvenue sur
            <br />
            Precious Stone
          </h2>
          <p className="text-center text-lg text-white/90 max-w-md text-luxi">
            Rejoignez notre communauté et découvrez une expérience unique
          </p>
          <div className="mt-8 flex space-x-2">
            <div className="w-3 h-3 bg-white/60 rounded-full"></div>
            <div className="w-3 h-3 bg-white/40 rounded-full"></div>
            <div className="w-3 h-3 bg-white/20 rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 bg-bg p-8 lg:p-12">
        <div className="max-w-md mx-auto">
          {/* En-tête */}
          <div className="text-center mb-8">
            <div className="inline-block p-1 bg-primary/10 rounded-full mb-4">
              {Icon && <Icon className="w-8 h-8 text-primary" />}
            </div>
            <h2 className="text-3xl font-bold text-accent mb-2 text-royalSerif">
              {title}
            </h2>
            <p className="text-secondary text-sm">
              {text}
            </p>
          </div>

          {/* Formulaire */}
          <div className="space-y-5">{children}</div>
        </div>
      </div>
    </div>
  </div>
</div>
    </>
  );
}

export default AuthLayout;
