import DeshboardSidebar from "../components/dashboard/DeshboardSidebar";

export default function DeshboardLayout({ children }) {
  return (
   <div className="flex h-screen bg-background">
    <div className=" flex flex-1 overflow-hidden">
        {/* sidebar */}
        <DeshboardSidebar></DeshboardSidebar>
        <div  className="flex-1">
          {/* navbar */}
        <div className=" border border-bottom-1 p-5">Navbar</div>
        {/* main */}
        <main className="p-10">
            
            {children}
        </main>
        </div>
    </div>
   </div>
  );
}