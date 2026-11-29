
import { Phone, Mail, Droplets, Calendar } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function PatientCard() {
  const { healthcareData } = useApp();
  const p = healthcareData.patient;

  return (
    <div className="bg-white rounded-[28px] shadow-sm border p-8">
      <div className="flex flex-col xl:flex-row gap-8 items-center">

        {/* Avatar */}
        <div className="w-36 h-36 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white text-5xl font-bold shadow-lg">
          SG
        </div>

        {/* Details */}
        <div className="flex-1">
          <div className="flex flex-col lg:flex-row justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">
                {p.name}
              </h2>
              <p className="text-slate-500 mt-1">
                Patient ID • {p.id}
              </p>
            </div>

            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full h-fit font-medium">
              ● Active Patient
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

            <div className="bg-slate-50 rounded-2xl p-4">
              <Calendar size={18} className="text-teal-600" />
              <p className="text-xs text-slate-400 mt-3">Age</p>
              <h3 className="font-bold text-lg">{p.age} Years</h3>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4">
              <Droplets size={18} className="text-red-500" />
              <p className="text-xs text-slate-400 mt-3">Blood Group</p>
              <h3 className="font-bold text-lg">{p.bloodGroup}</h3>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4">
              <Phone size={18} className="text-teal-600" />
              <p className="text-xs text-slate-400 mt-3">Phone</p>
              <h3 className="font-bold text-lg">{p.phone}</h3>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4">
              <Mail size={18} className="text-teal-600" />
              <p className="text-xs text-slate-400 mt-3">Email</p>
              <h3 className="font-bold text-sm">{p.email}</h3>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}