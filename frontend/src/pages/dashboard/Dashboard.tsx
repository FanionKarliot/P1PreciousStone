import DashboardLayout from "../../components/layout/dashboard/DashboardLayout";

function Dashboard() {
  return (
    <>
      <div>
        <div>
          <DashboardLayout>
              {/* Votre contenu ici */}
              <h1 className="text-title text-accent text-royalSerif">
                Bienvenue sur votre Dashboard
              </h1>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-primary/10 p-6 rounded-lg border border-primary/20">
                  <h3 className="text-subtitle text-primary">Statistique 1</h3>
                </div>
                {/* ... */}
              </div>
          </DashboardLayout>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
